import React, { useCallback, useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import DonationTypeSelection from './components/DonationTypeSelection.jsx';
import BeneficiarySelection from './components/BeneficiarySelection.jsx';
import DonationForm from './components/DonationForm.jsx';
import DonationComplete from './components/DonationComplete.jsx';
import DonationHistory from './components/DonationHistory.jsx';
import SnapshotSection from './components/SnapshotSection.jsx';
import { getContract, getProvider, SEPOLIA_CHAIN_ID } from './lib/ethereum.js';

const INITIAL_DONATIONS = [];

function buildSnapshotFromDonations(donations) {
  if (!donations || donations.length === 0) {
    return 'totalDonations=0;totalAmount=0;lastBeneficiary=none;lastUpdatedAt=none';
  }

  const totalDonations = donations.length;
  const totalAmount = donations.reduce((sum, d) => sum + (d.amount || 0), 0);
  const lastDonation = donations[0];
  const lastBeneficiary = lastDonation.beneficiaryLabel || 'none';
  const lastUpdatedAt = lastDonation.updatedAt || 'none';

  return `totalDonations=${totalDonations};totalAmount=${totalAmount};lastBeneficiary=${lastBeneficiary};lastUpdatedAt=${lastUpdatedAt}`;
}

function parseSnapshot(snapshot) {
  if (!snapshot) return null;

  const parts = snapshot.split(';').filter(Boolean);
  const result = {};

  for (const part of parts) {
    const [k, v] = part.split('=');
    if (k && v !== undefined) result[k.trim()] = v.trim();
  }

  return {
    totalDonations: Number(result.totalDonations || 0),
    totalAmount: Number(result.totalAmount || 0),
    lastBeneficiary: result.lastBeneficiary || 'none',
    lastUpdatedAt: result.lastUpdatedAt || 'none',
  };
}

function parseSingleDonation(snapshot) {
  if (!snapshot) return null;

  const parts = snapshot.split(';').filter(Boolean);
  const result = {};

  for (const part of parts) {
    const [k, v] = part.split('=');
    if (k && v !== undefined) result[k.trim()] = v.trim();
  }

  // type=singleDonation 형식인 경우
  if (result.type === 'singleDonation') {
    return {
      donorNickname: result.donorNickname || '',
      foundationName: result.foundationName || '개인',
      beneficiaryLabel: result.beneficiaryLabel || '',
      amount: Number(result.amount || 0),
      createdAt: result.createdAt || '',
    };
  }

  return null;
}

function formatDateTime(d = new Date()) {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  const hours = String(d.getHours()).padStart(2, '0');
  const minutes = String(d.getMinutes()).padStart(2, '0');
  return `${year}-${month}-${day} ${hours}:${minutes}`;
}

function App() {
  const [account, setAccount] = useState('');
  const [donations, setDonations] = useState(INITIAL_DONATIONS);
  const [contractHistory, setContractHistory] = useState(null);
  const [currentStep, setCurrentStep] = useState(1);

  // 기부 플로우 상태
  const [donationFlow, setDonationFlow] = useState(null); // null | 'type' | 'beneficiary' | 'form' | 'complete'
  const [selectedType, setSelectedType] = useState(null); // 'personal' | 'foundation' | null
  const [selectedFoundation, setSelectedFoundation] = useState(null);
  const [selectedBeneficiary, setSelectedBeneficiary] = useState(null);
  const [lastDonationResult, setLastDonationResult] = useState(null);
  const [userNFTs, setUserNFTs] = useState([]);

  const [connectingWallet, setConnectingWallet] = useState(false);
  const [creatingDonation, setCreatingDonation] = useState(false);
  const [loadingLastSnapshot, setLoadingLastSnapshot] = useState(false);

  const handleConnectWallet = useCallback(async () => {
    if (connectingWallet) return;

    setConnectingWallet(true);
    try {
      if (typeof window === 'undefined' || !window.ethereum) {
        window.alert('MetaMask가 설치되어 있지 않습니다.');
        return;
      }

      const provider = await getProvider();
      const network = await provider.getNetwork();
      const chainId = Number(network.chainId);
      if (chainId !== SEPOLIA_CHAIN_ID) {
        window.alert('MetaMask 네트워크를 Sepolia 테스트넷으로 변경해주세요.');
        return;
      }

      const accounts = await provider.send('eth_requestAccounts', []);
      if (!accounts || accounts.length === 0) {
        window.alert('지갑 계정을 확인할 수 없습니다.');
        return;
      }

      setAccount(accounts[0]);
    } catch (err) {
      console.error(err);
      if (err.message === 'METAMASK_NOT_FOUND') {
        window.alert('MetaMask가 설치되어 있지 않습니다.');
      } else if (err.message === 'WRONG_NETWORK') {
        window.alert('MetaMask 네트워크를 Sepolia 테스트넷으로 변경해주세요.');
      } else {
        window.alert('지갑을 연결하는 중 문제가 발생했습니다.');
      }
    } finally {
      setConnectingWallet(false);
    }
  }, [connectingWallet]);

  const handleSelectDonationType = useCallback((type) => {
    setSelectedType(type);
    if (type === 'foundation') {
      setDonationFlow('type');
    } else {
      setDonationFlow('beneficiary');
    }
  }, []);

  const handleSelectFoundation = useCallback((foundationName) => {
    setSelectedFoundation(foundationName);
    setDonationFlow('beneficiary');
  }, []);

  const handleSelectBeneficiary = useCallback((beneficiaryLabel) => {
    setSelectedBeneficiary(beneficiaryLabel);
    setDonationFlow('form');
  }, []);

  const handleSubmitDonation = useCallback(
    async ({ donorNickname, amount }) => {
      if (!account) {
        window.alert('먼저 지갑을 연결해주세요.');
        return;
      }

      const now = new Date();
      const recordedAt = formatDateTime(now);

      const foundationName = selectedType === 'foundation' ? selectedFoundation : null;

      const newDonation = {
        id: Date.now(),
        donorNickname,
        foundationName: foundationName || '개인',
        beneficiaryLabel: selectedBeneficiary,
        amount,
        currency: 'KRW',
        stages: [
          {
            key: 'donated',
            label: `${donorNickname} 님이 ${amount.toLocaleString('ko-KR')}원을 기부로 약정했습니다.`,
            done: true,
          },
          ...(selectedType === 'foundation'
            ? [
                {
                  key: 'sentByFoundation',
                  label: `${foundationName}이(가) ${selectedBeneficiary}에게 송금했습니다.`,
                  done: true,
                },
              ]
            : []),
          {
            key: 'received',
            label: `${selectedBeneficiary}이(가) '잘 받았습니다' 확인을 남겼습니다.`,
            done: true,
          },
        ],
        updatedAt: recordedAt,
      };

      setDonations((prev) => [newDonation, ...prev]);

      const snapshotString = `type=singleDonation;donorNickname=${donorNickname};foundationName=${foundationName || '개인'};beneficiaryLabel=${selectedBeneficiary};amount=${amount};createdAt=${recordedAt}`;

      try {
        setCreatingDonation(true);
        const contract = await getContract(true);
        
        // 스냅샷 저장과 NFT 발행을 함께 수행
        const tx = await contract.saveSnapshotAndMintNFT(
          snapshotString,
          donorNickname,
          foundationName || '개인',
          selectedBeneficiary,
          amount,
          recordedAt
        );
        const receipt = await tx.wait();
        
        // NFT 발행 이벤트에서 tokenId 추출 (선택사항)
        let tokenId = null;
        if (receipt.logs) {
          // NFTMinted 이벤트 찾기
          const nftMintedEvent = receipt.logs.find((log) => {
            try {
              const parsed = contract.interface.parseLog(log);
              return parsed && parsed.name === 'NFTMinted';
            } catch {
              return false;
            }
          });
          if (nftMintedEvent) {
            try {
              const parsed = contract.interface.parseLog(nftMintedEvent);
              tokenId = parsed.args.tokenId.toString();
            } catch (err) {
              console.warn('Failed to parse NFT tokenId:', err);
            }
          }
        }

        setLastDonationResult({
          donorNickname,
          foundation: foundationName,
          beneficiary: selectedBeneficiary,
          amount,
          recordedAt,
          tokenId,
        });
        setDonationFlow('complete');
      } catch (err) {
        console.error(err);
        window.alert('기부 흐름을 기록하는 중 문제가 발생했습니다.');
      } finally {
        setCreatingDonation(false);
      }
    },
    [account, selectedType, selectedFoundation, selectedBeneficiary],
  );

  const handleBackToStart = useCallback(() => {
    setDonationFlow(null);
    setSelectedType(null);
    setSelectedFoundation(null);
    setSelectedBeneficiary(null);
    setLastDonationResult(null);
  }, []);

  const handleBackFromBeneficiary = useCallback(() => {
    if (selectedType === 'foundation') {
      setDonationFlow('type');
      setSelectedFoundation(null);
    } else {
      setDonationFlow(null);
      setSelectedType(null);
    }
    setSelectedBeneficiary(null);
  }, [selectedType]);

  const handleBackFromForm = useCallback(() => {
    setDonationFlow('beneficiary');
    // beneficiary는 유지
  }, []);

  const handleLoadLastSnapshot = useCallback(async () => {
    try {
      setLoadingLastSnapshot(true);
      const contract = await getContract(false);
      const latestSnapshot = await contract.lastSnapshot();
      if (!latestSnapshot) {
        setContractHistory(null);
        window.alert('아직 기록이 없습니다.');
        return;
      }

      const parsed = parseSingleDonation(latestSnapshot);
      if (parsed) {
        setContractHistory(parsed);
      } else {
        setContractHistory(null);
        window.alert('기부 기록 형식이 올바르지 않습니다.');
      }
    } catch (err) {
      console.error(err);
      window.alert('이력을 불러오는 중 문제가 발생했습니다.');
    } finally {
      setLoadingLastSnapshot(false);
    }
  }, []);

  useEffect(() => {
    const bootstrap = async () => {
      if (typeof window === 'undefined' || !window.ethereum) return;
      try {
        const provider = await getProvider();
        const accounts = await provider.send('eth_accounts', []);
        if (accounts && accounts.length > 0) {
          setAccount(accounts[0]);
        }

        try {
          const contract = await getContract(false);
          const latestSnapshot = await contract.lastSnapshot();
          if (latestSnapshot) {
            const parsed = parseSingleDonation(latestSnapshot);
            if (parsed) {
              setContractHistory(parsed);
            }
          }
          
          // 사용자 NFT 목록 로드
          if (accounts && accounts.length > 0) {
            const tokenIds = await contract.getOwnedTokens(accounts[0]);
            if (tokenIds && tokenIds.length > 0) {
              const nftPromises = tokenIds.map(async (tokenId) => {
                const nft = await contract.getDonationNFT(tokenId);
                return {
                  tokenId: tokenId.toString(),
                  donorNickname: nft.donorNickname,
                  foundationName: nft.foundationName,
                  beneficiaryLabel: nft.beneficiaryLabel,
                  amount: Number(nft.amount),
                  createdAt: nft.createdAt,
                  mintedBlock: Number(nft.mintedBlock),
                };
              });
              const nfts = await Promise.all(nftPromises);
              setUserNFTs(nfts);
            }
          }
        } catch (innerErr) {
          console.warn('초기 기록을 불러오는 데 실패했습니다.', innerErr);
        }
      } catch (err) {
        console.warn('초기 지갑 / 네트워크 상태 확인 실패', err);
      }
    };

    bootstrap();
  }, []);

  return (
    <div className="app-shell">
      <main className="app-container">
        <Header account={account} onConnectWallet={handleConnectWallet} connecting={connectingWallet} />
        <div
          style={{
            display: 'flex',
            gap: '8px',
            marginBottom: '16px',
          }}
        >
          <button
            type="button"
            className="secondary-button"
            style={{
              flex: 1,
              backgroundColor: currentStep === 1 ? '#111' : '#fff',
              color: currentStep === 1 ? '#fff' : '#333',
            }}
            onClick={() => setCurrentStep(1)}
          >
            기부하기
          </button>
          <button
            type="button"
            className="secondary-button"
            style={{
              flex: 1,
              backgroundColor: currentStep === 2 ? '#111' : '#fff',
              color: currentStep === 2 ? '#fff' : '#333',
            }}
            onClick={() => setCurrentStep(2)}
          >
            스마트 컨트랙트 이력
          </button>
        </div>

        {currentStep === 1 && (
          <>
            {donationFlow === null && (
              <DonationTypeSelection
                onSelectType={handleSelectDonationType}
              />
            )}

            {donationFlow === 'type' && (
              <DonationTypeSelection
                onSelectType={handleSelectDonationType}
                onSelectFoundation={handleSelectFoundation}
              />
            )}

            {donationFlow === 'beneficiary' && (
              <BeneficiarySelection
                donationType={selectedType}
                foundationName={selectedFoundation}
                onSelectBeneficiary={handleSelectBeneficiary}
                onBack={handleBackFromBeneficiary}
              />
            )}

            {donationFlow === 'form' && (
              <DonationForm
                donationType={selectedType}
                foundationName={selectedFoundation}
                beneficiaryLabel={selectedBeneficiary}
                onSubmit={handleSubmitDonation}
                onBack={handleBackFromForm}
                creating={creatingDonation}
              />
            )}

            {donationFlow === 'complete' && lastDonationResult && (
              <DonationComplete
                donationType={selectedType}
                donorNickname={lastDonationResult.donorNickname}
                foundationName={lastDonationResult.foundation}
                beneficiaryLabel={lastDonationResult.beneficiary}
                amount={lastDonationResult.amount}
                recordedAt={lastDonationResult.recordedAt}
                tokenId={lastDonationResult.tokenId}
                onBackToStart={handleBackToStart}
              />
            )}

            {donationFlow === null && (
              <DonationHistory donations={donations} contractHistory={contractHistory} userNFTs={userNFTs} />
            )}
          </>
        )}

        {currentStep === 2 && (
          <SnapshotSection
            contractHistory={contractHistory}
            onLoadLastSnapshot={handleLoadLastSnapshot}
            loadingLast={loadingLastSnapshot}
            onBackToFlow={() => setCurrentStep(1)}
          />
        )}
      </main>
    </div>
  );
}

export default App;
