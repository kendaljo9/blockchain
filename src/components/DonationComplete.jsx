import React from 'react';
import NFTCertificate from './NFTCertificate.jsx';

export default function DonationComplete({
  donationType,
  donorNickname,
  foundationName,
  beneficiaryLabel,
  amount,
  recordedAt,
  tokenId,
  onBackToStart,
}) {
  return (
    <section className="card">
      <div style={{ textAlign: 'center', marginBottom: '24px' }}>
        <div style={{ fontSize: '4rem', marginBottom: '16px' }}>✅</div>
        <h2 style={{ margin: 0, marginBottom: '8px', fontSize: '1.5rem' }}>
          기부가 완료되었습니다
        </h2>
      </div>

      <div
        style={{
          padding: '24px',
          borderRadius: '12px',
          backgroundColor: '#fafafa',
          marginBottom: '24px',
        }}
      >
        <div
          style={{
            marginBottom: '16px',
            paddingBottom: '16px',
            borderBottom: '1px solid #e0e0e0',
          }}
        >
          <div style={{ fontSize: '0.9rem', color: '#666', marginBottom: '4px' }}>
            기부 유형
          </div>
          <div style={{ fontSize: '1.1rem', fontWeight: 600 }}>
            {donationType === 'personal' ? '개인 기부' : '재단 기부'}
          </div>
        </div>

        {foundationName && (
          <div
            style={{
              marginBottom: '16px',
              paddingBottom: '16px',
              borderBottom: '1px solid #e0e0e0',
            }}
          >
            <div style={{ fontSize: '0.9rem', color: '#666', marginBottom: '4px' }}>
              재단
            </div>
            <div style={{ fontSize: '1.1rem', fontWeight: 600 }}>{foundationName}</div>
          </div>
        )}

        <div
          style={{
            marginBottom: '16px',
            paddingBottom: '16px',
            borderBottom: '1px solid #e0e0e0',
          }}
        >
          <div style={{ fontSize: '0.9rem', color: '#666', marginBottom: '4px' }}>
            수혜자
          </div>
          <div style={{ fontSize: '1.1rem', fontWeight: 600 }}>{beneficiaryLabel}</div>
        </div>

        <div
          style={{
            marginBottom: '16px',
            paddingBottom: '16px',
            borderBottom: '1px solid #e0e0e0',
          }}
        >
          <div style={{ fontSize: '0.9rem', color: '#666', marginBottom: '4px' }}>
            기부 금액
          </div>
          <div style={{ fontSize: '1.1rem', fontWeight: 600 }}>
            {amount?.toLocaleString('ko-KR')}원
          </div>
        </div>

        <div>
          <div style={{ fontSize: '0.9rem', color: '#666', marginBottom: '4px' }}>
            기록 시각
          </div>
          <div style={{ fontSize: '1.1rem', fontWeight: 600 }}>{recordedAt}</div>
        </div>
      </div>

      <div style={{ marginBottom: '24px' }}>
        <div style={{ textAlign: 'center', marginBottom: '16px' }}>
          <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 600 }}>NFT 인증 카드</h3>
          {tokenId && (
            <div style={{ fontSize: '0.85rem', color: '#666', marginTop: '4px' }}>
              Token ID: #{tokenId}
            </div>
          )}
        </div>
        <NFTCertificate
          donation={{
            donorNickname: donorNickname || '익명',
            amount,
            foundationName: foundationName || '개인',
            beneficiaryLabel,
            updatedAt: recordedAt,
          }}
        />
      </div>

      {onBackToStart && (
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <button
            type="button"
            className="primary-button"
            onClick={onBackToStart}
            style={{ minWidth: '200px' }}
          >
            다시 기부하기
          </button>
        </div>
      )}
    </section>
  );
}

