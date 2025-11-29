import React from 'react';
import NFTCertificate from './NFTCertificate.jsx';

// 기부 흐름 단계 시각화 컴포넌트
function DonationFlowSteps({ donation }) {
  if (!donation) return null;

  const isFoundationDonation = donation.foundationName && donation.foundationName !== '개인';
  const steps = [
    {
      key: 'donor',
      label: '기부자',
      value: donation.donorNickname,
      icon: '💝',
      completed: true,
    },
    ...(isFoundationDonation
      ? [
          {
            key: 'foundation',
            label: '재단',
            value: donation.foundationName,
            icon: '🏛️',
            completed: donation.stages?.some((s) => s.key === 'sentByFoundation' && s.done) || false,
          },
        ]
      : []),
    {
      key: 'beneficiary',
      label: '수혜자',
      value: donation.beneficiaryLabel,
      icon: '🏡',
      completed: donation.stages?.some((s) => s.key === 'received' && s.done) || false,
    },
  ];

  const totalSteps = steps.length;
  const completedSteps = steps.filter((s) => s.completed).length;
  const progressPercentage = totalSteps > 0 ? (completedSteps / totalSteps) * 100 : 0;

  return (
    <div style={{ marginBottom: '16px' }}>
      {/* 진행률 바 */}
      <div style={{ marginBottom: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
          <span style={{ fontSize: '0.9rem', fontWeight: 600, color: '#333' }}>
            기부 진행 상태
          </span>
          <span style={{ fontSize: '0.85rem', color: '#666' }}>
            {completedSteps}/{totalSteps} 단계 완료 ({Math.round(progressPercentage)}%)
          </span>
        </div>
        <div
          style={{
            width: '100%',
            height: '8px',
            backgroundColor: '#e0e0e0',
            borderRadius: '999px',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: `${progressPercentage}%`,
              height: '100%',
              backgroundColor: progressPercentage === 100 ? '#4caf50' : '#2196f3',
              borderRadius: '999px',
              transition: 'width 0.3s ease',
            }}
          />
        </div>
      </div>

      {/* 단계별 표시 */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          flexWrap: 'wrap',
        }}
      >
        {steps.map((step, index) => (
          <React.Fragment key={step.key}>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                flex: '1',
                minWidth: '100px',
              }}
            >
              <div
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '50%',
                  backgroundColor: step.completed ? '#4caf50' : '#e0e0e0',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '20px',
                  marginBottom: '8px',
                  transition: 'all 0.3s ease',
                  boxShadow: step.completed
                    ? '0 2px 8px rgba(76, 175, 80, 0.3)'
                    : 'none',
                }}
              >
                {step.completed ? '✅' : step.icon}
              </div>
              <div
                style={{
                  fontSize: '0.75rem',
                  color: '#666',
                  marginBottom: '4px',
                  fontWeight: 500,
                }}
              >
                {step.label}
              </div>
              <div
                style={{
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  color: step.completed ? '#333' : '#999',
                  textAlign: 'center',
                  wordBreak: 'break-word',
                }}
              >
                {step.value}
              </div>
            </div>
            {index < steps.length - 1 && (
              <div
                style={{
                  flex: '0 0 auto',
                  width: '24px',
                  height: '2px',
                  backgroundColor: steps[index].completed && steps[index + 1].completed
                    ? '#4caf50'
                    : '#e0e0e0',
                  marginTop: '-24px',
                  transition: 'background-color 0.3s ease',
                }}
              />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

export default function DonationHistory({ donations, contractHistory, userNFTs = [] }) {
  const foundationDonations = donations.filter((d) => d.foundationName && d.foundationName !== '개인');
  const personalDonations = donations.filter((d) => !d.foundationName || d.foundationName === '개인');

  return (
    <section className="card">
      <h2 style={{ marginTop: 0, marginBottom: '24px', fontSize: '1.3rem' }}>
        기부 내역
      </h2>

      {userNFTs && userNFTs.length > 0 && (
        <div style={{ marginBottom: '24px' }}>
          <h3 style={{ marginBottom: '12px', fontSize: '1.1rem', fontWeight: 600 }}>
            내 NFT 기부 인증서 ({userNFTs.length}개)
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {userNFTs.map((nft) => {
              const donation = {
                donorNickname: nft.donorNickname,
                foundationName: nft.foundationName,
                beneficiaryLabel: nft.beneficiaryLabel,
                amount: nft.amount,
                updatedAt: nft.createdAt,
                tokenId: nft.tokenId,
                stages: [
                  { key: 'donated', done: true },
                  ...(nft.foundationName !== '개인'
                    ? [{ key: 'sentByFoundation', done: true }]
                    : []),
                  { key: 'received', done: true },
                ],
              };
              return (
                <div
                  key={nft.tokenId}
                  className="card"
                  style={{
                    padding: '20px',
                    fontSize: '0.95rem',
                  }}
                >
                  <DonationFlowSteps donation={donation} />
                  <div style={{ marginBottom: '12px', fontSize: '0.85rem', color: '#888' }}>
                    Token ID: #{nft.tokenId} · 블록: {nft.mintedBlock}
                  </div>
                  <NFTCertificate donation={donation} />
                </div>
              );
            })}
          </div>
        </div>
      )}

      {contractHistory && (
        <div
          style={{
            padding: '16px',
            borderRadius: '12px',
            backgroundColor: '#f0f7ff',
            marginBottom: '24px',
            border: '1px solid #c7e0ff',
          }}
        >
          <div style={{ fontSize: '0.9rem', color: '#666', marginBottom: '8px' }}>
            스마트 컨트랙트 기록 (최근)
          </div>
          <div style={{ fontSize: '1rem', fontWeight: 600, color: '#333' }}>
            {contractHistory.donorNickname} {contractHistory.amount.toLocaleString('ko-KR')}원 · {contractHistory.createdAt}
          </div>
        </div>
      )}

      {foundationDonations.length > 0 && (
        <div style={{ marginBottom: '24px' }}>
          <h3 style={{ marginBottom: '12px', fontSize: '1.1rem', fontWeight: 600 }}>
            재단 기부
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {foundationDonations.map((donation) => (
              <div
                key={donation.id}
                className="card"
                style={{
                  padding: '20px',
                  fontSize: '0.95rem',
                }}
              >
                <DonationFlowSteps donation={donation} />
                <div style={{ marginBottom: '16px', color: '#666', paddingTop: '12px', borderTop: '1px solid #f0f0f0' }}>
                  {donation.amount.toLocaleString('ko-KR')}원 · {donation.updatedAt}
                </div>
                <NFTCertificate donation={donation} />
              </div>
            ))}
          </div>
        </div>
      )}

      {personalDonations.length > 0 && (
        <div>
          <h3 style={{ marginBottom: '12px', fontSize: '1.1rem', fontWeight: 600 }}>
            개인 기부
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {personalDonations.map((donation) => (
              <div
                key={donation.id}
                className="card"
                style={{
                  padding: '20px',
                  fontSize: '0.95rem',
                }}
              >
                <DonationFlowSteps donation={donation} />
                <div style={{ marginBottom: '16px', color: '#666', paddingTop: '12px', borderTop: '1px solid #f0f0f0' }}>
                  {donation.amount.toLocaleString('ko-KR')}원 · {donation.updatedAt}
                </div>
                <NFTCertificate donation={donation} />
              </div>
            ))}
          </div>
        </div>
      )}

      {donations.length === 0 && !contractHistory && (!userNFTs || userNFTs.length === 0) && (
        <div
          style={{
            padding: '24px',
            borderRadius: '12px',
            backgroundColor: '#fafafa',
            textAlign: 'center',
            fontSize: '0.9rem',
            color: '#777',
          }}
        >
          아직 기부 내역이 없습니다.
        </div>
      )}
    </section>
  );
}

