import React from 'react';

export default function SnapshotSection({
  contractHistory,
  onLoadLastSnapshot,
  loadingLast,
  onBackToFlow,
}) {
  return (
    <section className="card">
      <h2 style={{ marginTop: 0, marginBottom: '18px', fontSize: '1.3rem' }}>
        스마트 컨트랙트 이력
      </h2>

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '10px',
          marginBottom: '18px',
        }}
      >
        <button
          type="button"
          className="primary-button"
          onClick={onLoadLastSnapshot}
          disabled={loadingLast}
        >
          {loadingLast ? '불러오는 중...' : '이력 조회하기'}
        </button>
      </div>

      {typeof onBackToFlow === 'function' && (
        <div
          style={{
            marginBottom: '18px',
            display: 'flex',
            justifyContent: 'flex-start',
          }}
        >
          <button
            type="button"
            className="secondary-button"
            onClick={onBackToFlow}
          >
            ← 기부하기로
          </button>
        </div>
      )}

      {contractHistory ? (
        <div
          style={{
            padding: '20px',
            borderRadius: '14px',
            backgroundColor: '#f0f7ff',
            border: '1px solid #c7e0ff',
          }}
        >
          <div
            style={{
              marginBottom: '12px',
              fontWeight: 600,
              fontSize: '1.1rem',
            }}
          >
            최근 기록
          </div>
          <div style={{ fontSize: '1rem', color: '#333', lineHeight: '1.6' }}>
            <div style={{ marginBottom: '8px' }}>
              <strong>{contractHistory.donorNickname}</strong> {contractHistory.amount.toLocaleString('ko-KR')}원
            </div>
            <div style={{ fontSize: '0.9rem', color: '#666' }}>
              {contractHistory.createdAt}
            </div>
            {contractHistory.foundationName && contractHistory.foundationName !== '개인' && (
              <div style={{ marginTop: '8px', fontSize: '0.95rem', color: '#555' }}>
                재단: {contractHistory.foundationName} → {contractHistory.beneficiaryLabel}
              </div>
            )}
            {(!contractHistory.foundationName || contractHistory.foundationName === '개인') && (
              <div style={{ marginTop: '8px', fontSize: '0.95rem', color: '#555' }}>
                수혜자: {contractHistory.beneficiaryLabel}
              </div>
            )}
          </div>
        </div>
      ) : (
        <div
          style={{
            padding: '18px',
            borderRadius: '14px',
            backgroundColor: '#fafafa',
            fontSize: '0.9rem',
            color: '#777',
          }}
        >
          아직 기록이 없습니다. 위 버튼을 눌러 조회해보세요.
        </div>
      )}
    </section>
  );
}


