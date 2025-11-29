import React from 'react';

const BENEFICIARIES = [
  { id: 'single1', label: '한부모가정1' },
  { id: 'single2', label: '한부모가정2' },
  { id: 'single3', label: '한부모가정3' },
  { id: 'elderly1', label: '독거노인1' },
  { id: 'elderly2', label: '독거노인2' },
  { id: 'child1', label: '아동복지시설1' },
];

export default function BeneficiarySelection({
  donationType,
  foundationName,
  onSelectBeneficiary,
  onBack,
}) {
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
        <h2 style={{ margin: 0, fontSize: '1.3rem' }}>기부 대상 선택</h2>
      </div>

      <div style={{ marginBottom: '12px', fontSize: '0.95rem', color: '#666' }}>
        {donationType === 'foundation' && foundationName && (
          <span>재단: {foundationName} → </span>
        )}
        수혜자를 선택해주세요
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
          gap: '12px',
        }}
      >
        {BENEFICIARIES.map((beneficiary) => (
          <button
            key={beneficiary.id}
            type="button"
            className="card"
            onClick={() => onSelectBeneficiary(beneficiary.label)}
            style={{
              padding: '20px',
              border: 'none',
              cursor: 'pointer',
              textAlign: 'center',
              transition: 'transform 0.1s ease, box-shadow 0.1s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 12px 24px rgba(0,0,0,0.08)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.04)';
            }}
          >
            <div style={{ fontSize: '1.8rem', marginBottom: '8px' }}>🏡</div>
            <div style={{ fontWeight: 500, fontSize: '1rem' }}>{beneficiary.label}</div>
          </button>
        ))}
      </div>
    </section>
  );
}

