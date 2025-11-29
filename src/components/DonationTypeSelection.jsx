import React from 'react';

const FOUNDATIONS = [
  { id: 'hope', name: '희망나무 재단' },
  { id: 'love', name: '사랑의 열매' },
  { id: 'green', name: '녹색 어머니회' },
];

export default function DonationTypeSelection({ onSelectType, onSelectFoundation }) {
  return (
    <section className="card">
      <h2 style={{ marginTop: 0, marginBottom: '24px', fontSize: '1.3rem' }}>
        기부하기
      </h2>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '16px',
        }}
      >
        <button
          type="button"
          className="card"
          onClick={() => onSelectType('personal')}
          style={{
            padding: '24px',
            border: 'none',
            cursor: 'pointer',
            textAlign: 'left',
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
          <div style={{ fontSize: '2rem', marginBottom: '8px' }}>👤</div>
          <div style={{ fontWeight: 600, fontSize: '1.1rem', marginBottom: '4px' }}>
            개인 기부
          </div>
          <div style={{ fontSize: '0.9rem', color: '#666' }}>
            직접 수혜자에게 기부
          </div>
        </button>

        <button
          type="button"
          className="card"
          onClick={() => onSelectType('foundation')}
          style={{
            padding: '24px',
            border: 'none',
            cursor: 'pointer',
            textAlign: 'left',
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
          <div style={{ fontSize: '2rem', marginBottom: '8px' }}>🏛️</div>
          <div style={{ fontWeight: 600, fontSize: '1.1rem', marginBottom: '4px' }}>
            재단 기부
          </div>
          <div style={{ fontSize: '0.9rem', color: '#666' }}>
            재단을 통해 기부
          </div>
        </button>
      </div>

      {onSelectFoundation && (
        <div style={{ marginTop: '24px' }}>
          <div style={{ marginBottom: '12px', fontSize: '0.95rem', color: '#666' }}>
            재단을 선택해주세요
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
              gap: '12px',
            }}
          >
            {FOUNDATIONS.map((foundation) => (
              <button
                key={foundation.id}
                type="button"
                className="secondary-button"
                onClick={() => onSelectFoundation(foundation.name)}
                style={{ padding: '12px 16px' }}
              >
                {foundation.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

