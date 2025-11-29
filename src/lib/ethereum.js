import { BrowserProvider, Contract } from 'ethers';
import ABI from '../../abi.json';

const CONTRACT_ADDRESS = '0x48EE3A13cBf32fED387EEDA27c257d63B77bBf11';
const SEPOLIA_CHAIN_ID = 11155111;

export async function getProvider() {
  if (typeof window === 'undefined' || !window.ethereum) {
    throw new Error('METAMASK_NOT_FOUND');
  }

  const provider = new BrowserProvider(window.ethereum);
  const network = await provider.getNetwork();
  const chainId = Number(network.chainId);

  if (chainId !== SEPOLIA_CHAIN_ID) {
    throw new Error('WRONG_NETWORK');
  }

  return provider;
}

export async function getSigner() {
  const provider = await getProvider();

  // 요청 전 계정들을 MetaMask에 요청
  const accounts = await provider.send('eth_requestAccounts', []);
  const account = accounts && accounts.length > 0 ? accounts[0] : null;

  if (!account) {
    throw new Error('NO_ACCOUNTS');
  }

  const signer = await provider.getSigner();

  return { signer, account };
}

export async function getContract(useSigner = false) {
  if (useSigner) {
    const { signer } = await getSigner();
    return new Contract(CONTRACT_ADDRESS, ABI, signer);
  }

  const provider = await getProvider();
  return new Contract(CONTRACT_ADDRESS, ABI, provider);
}

export { CONTRACT_ADDRESS, SEPOLIA_CHAIN_ID };


