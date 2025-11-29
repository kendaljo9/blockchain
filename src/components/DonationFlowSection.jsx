import React, { useState } from 'react';
import DonationCard from './DonationCard.jsx';

export default function DonationFlowSection({
  donations,
  onCreateDonation,
  creating,
  onGoNextStep,
}) {
  const [donorNickname, setDonorNickname] = useState('익명');
  const [beneficiaryLabel, setBeneficiaryLabel] = useState('한부모가정1');
  const [amount, setAmount] = useState('30000');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!onCreateDonation || creating) return;

    const numericAmount = Number(amount);
    if (!numericAmount || numericAmount <= 0) {
      window.alert('금액을 올바르게 입력해주세요.');
      return;
    }

    onCreateDonation({
      donorNickname: donorNickname || '익명',
      beneficiaryLabel,
      amount: numericAmount,
    });
  };

  return (
    <section className="card">
      <h2 style={{ marginTop: 0, marginBottom: '18px', fontSize: '1.3rem' }}>
        기부 흐름
      </h2>

      <form
        onSubmit={handleSubmit}
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '10px',
          alignItems: 'center',
          marginBottom: '18px',
        }}
      >
        <input
          type="text"
          placeholder="익명"
          value={donorNickname}
          onChange={(e) => setDonorNickname(e.target.value)}
          className="input-pill"
          style={{ flex: '1 1 140px', minWidth: '120px' }}
        />
        <select
          value={beneficiaryLabel}
          onChange={(e) => setBeneficiaryLabel(e.target.value)}
          className="input-pill"
          style={{ flex: '1 1 150px', minWidth: '140px' }}
        >
          <option value="한부모가정1">한부모가정1</option>
          <option value="한부모가정2">한부모가정2</option>
          <option value="한부모가정3">한부모가정3</option>
        </select>
        <input
          type="number"
          placeholder="30000"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="input-pill"
          style={{ width: '120px' }}
        />
        <button
          type="submit"
          className="primary-button"
          disabled={creating}
          style={{ whiteSpace: 'nowrap' }}
        >
          {creating ? '기록 중...' : '기부하기'}
        </button>
      </form>

      {donations && donations.length > 0 ? (
        <>
          <div
            style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '12px' }}
          >
            {donations.map((donation) => (
              <DonationCard key={donation.id} donation={donation} />
            ))}
          </div>
          {typeof onGoNextStep === 'function' && (
            <div
              style={{
                display: 'flex',
                justifyContent: 'flex-end',
                marginTop: '12px',
              }}
            >
              <button
                type="button"
                className="primary-button"
                onClick={onGoNextStep}
              >
                요약 기록하기
              </button>
            </div>
          )}
        </>
      ) : null}
    </section>
  );
}


