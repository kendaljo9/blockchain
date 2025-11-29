import React, { useState } from 'react';

export default function DonationForm({
  donationType,
  foundationName,
  beneficiaryLabel,
  onSubmit,
  onBack,
  creating,
}) {
  const [donorNickname, setDonorNickname] = useState('익명');
  const [amount, setAmount] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!onSubmit || creating) return;

    const numericAmount = Number(amount);
    if (!numericAmount || numericAmount <= 0) {
      window.alert('금액을 올바르게 입력해주세요.');
      return;
    }

    onSubmit({
      donorNickname: donorNickname || '익명',
      amount: numericAmount,
    });
  };

  return (
    <section className="card">
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
        {onBack && (
          <button
            type="button"
            className="secondary-button"
            onClick={onBack}
            style={{ padding: '6px 12px', fontSize: '0.9rem' }}
          >
            ←
          </button>
        )}
        <h2 style={{ margin: 0, fontSize: '1.3rem' }}>기부하기</h2>
      </div>

      <div
        style={{
          padding: '16px',
          borderRadius: '12px',
          backgroundColor: '#fafafa',
          marginBottom: '24px',
        }}
      >
        <div style={{ marginBottom: '8px', fontSize: '0.95rem', color: '#666' }}>
          기부 유형: {donationType === 'personal' ? '개인 기부' : '재단 기부'}
        </div>
        {foundationName && (
          <div style={{ marginBottom: '8px', fontSize: '0.95rem', color: '#666' }}>
            재단: {foundationName}
          </div>
        )}
        <div style={{ fontSize: '0.95rem', color: '#666' }}>
          수혜자: {beneficiaryLabel}
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '16px' }}>
          <label
            style={{
              display: 'block',
              marginBottom: '8px',
              fontSize: '0.95rem',
              fontWeight: 500,
            }}
          >
            기부자 이름
          </label>
          <input
            type="text"
            placeholder="익명"
            value={donorNickname}
            onChange={(e) => setDonorNickname(e.target.value)}
            className="input-pill"
            style={{ width: '100%', padding: '12px 16px' }}
          />
        </div>

        <div style={{ marginBottom: '24px' }}>
          <label
            style={{
              display: 'block',
              marginBottom: '8px',
              fontSize: '0.95rem',
              fontWeight: 500,
            }}
          >
            기부 금액 (원)
          </label>
          <input
            type="number"
            placeholder="30000"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="input-pill"
            style={{ width: '100%', padding: '12px 16px' }}
          />
        </div>

        <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
          {onBack && (
            <button
              type="button"
              className="secondary-button"
              onClick={onBack}
              disabled={creating}
            >
              취소
            </button>
          )}
          <button
            type="submit"
            className="primary-button"
            disabled={creating}
            style={{ minWidth: '120px' }}
          >
            {creating ? '기록 중...' : '기부하기'}
          </button>
        </div>
      </form>
    </section>
  );
}

