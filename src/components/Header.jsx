import React from 'react';

function shortenAddress(address) {
  if (!address) return '';
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

export default function Header({ account, onConnectWallet, connecting }) {
  const isConnected = Boolean(account);

  return (
    <header className="card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
      <div>
        <h1 style={{ margin: 0, fontSize: '1.8rem' }}>💝 기부 흐름 Watchdog</h1>
        <p style={{ margin: '6px 0 0', color: '#666', fontSize: '0.95rem' }}>
          내 기부가 진짜 어디까지 갔는지 한눈에 보기
        </p>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        {isConnected ? (
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '0.9rem' }}>🟢 연결됨</div>
            <div style={{ fontSize: '0.85rem', color: '#555' }}>{shortenAddress(account)}</div>
          </div>
        ) : null}
        {!isConnected && (
          <button
            type="button"
            className="primary-button"
            onClick={onConnectWallet}
            disabled={connecting}
          >
            {connecting ? '지갑 연결 중...' : '🦊 MetaMask 지갑 연결하기'}
          </button>
        )}
      </div>
    </header>
  );
}


