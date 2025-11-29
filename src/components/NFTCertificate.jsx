import React from 'react';

// 더미 NFT 인증 카드 SVG
const NFTSVG = ({ donorName, amount, foundationName, beneficiaryLabel, date }) => (
  <svg
    width="320"
    height="200"
    viewBox="0 0 320 200"
    xmlns="http://www.w3.org/2000/svg"
    style={{ borderRadius: '12px', overflow: 'hidden' }}
  >
    {/* 배경 그라데이션 */}
    <defs>
      <linearGradient id="bgGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{ stopColor: '#667eea', stopOpacity: 1 }} />
        <stop offset="100%" style={{ stopColor: '#764ba2', stopOpacity: 1 }} />
      </linearGradient>
      <linearGradient id="shineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{ stopColor: '#ffffff', stopOpacity: 0.3 }} />
        <stop offset="100%" style={{ stopColor: '#ffffff', stopOpacity: 0 }} />
      </linearGradient>
    </defs>

    {/* 배경 */}
    <rect width="320" height="200" fill="url(#bgGradient)" />

    {/* 반짝이는 효과 */}
    <rect width="320" height="200" fill="url(#shineGradient)" />

    {/* 상단 장식 */}
    <circle cx="50" cy="30" r="20" fill="white" opacity="0.2" />
    <circle cx="270" cy="170" r="30" fill="white" opacity="0.15" />

    {/* NFT 텍스트 */}
    <text
      x="160"
      y="40"
      fontSize="14"
      fontWeight="600"
      fill="white"
      textAnchor="middle"
      opacity="0.9"
    >
      NFT CERTIFICATE
    </text>

    {/* 기부 인증 */}
    <text
      x="160"
      y="70"
      fontSize="20"
      fontWeight="700"
      fill="white"
      textAnchor="middle"
    >
      기부 인증서
    </text>

    {/* 기부자 이름 */}
    <text
      x="160"
      y="100"
      fontSize="16"
      fontWeight="600"
      fill="white"
      textAnchor="middle"
    >
      {donorName}
    </text>

    {/* 금액 */}
    <text
      x="160"
      y="125"
      fontSize="18"
      fontWeight="700"
      fill="#ffd700"
      textAnchor="middle"
    >
      {amount.toLocaleString('ko-KR')}원
    </text>

    {/* 재단/수혜자 정보 */}
    {foundationName && foundationName !== '개인' ? (
      <text
        x="160"
        y="155"
        fontSize="12"
        fill="white"
        textAnchor="middle"
        opacity="0.9"
      >
        {foundationName} → {beneficiaryLabel}
      </text>
    ) : (
      <text
        x="160"
        y="155"
        fontSize="12"
        fill="white"
        textAnchor="middle"
        opacity="0.9"
      >
        {beneficiaryLabel}
      </text>
    )}

    {/* 날짜 */}
    <text
      x="160"
      y="180"
      fontSize="11"
      fill="white"
      textAnchor="middle"
      opacity="0.8"
    >
      {date}
    </text>

    {/* 하단 장식 라인 */}
    <line x1="60" y1="190" x2="260" y2="190" stroke="white" strokeWidth="1" opacity="0.3" />
  </svg>
);

export default function NFTCertificate({ donation }) {
  if (!donation) return null;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '12px',
      }}
    >
      <div
        style={{
          padding: '8px',
          borderRadius: '16px',
          backgroundColor: '#f5f5f5',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        }}
      >
        <NFTSVG
          donorName={donation.donorNickname}
          amount={donation.amount}
          foundationName={donation.foundationName}
          beneficiaryLabel={donation.beneficiaryLabel}
          date={donation.updatedAt}
        />
      </div>
      <div
        style={{
          fontSize: '0.85rem',
          color: '#666',
          textAlign: 'center',
        }}
      >
        블록체인 인증 완료
        {donation.tokenId && (
          <div style={{ marginTop: '4px', fontSize: '0.75rem', color: '#888' }}>
            Token ID: #{donation.tokenId}
          </div>
        )}
      </div>
    </div>
  );
}

