import React from 'react';

export default function DonationCard({ donation }) {
  if (!donation) return null;

  const allDone = donation.stages && donation.stages.every((s) => s.done);
  const isFoundationDonation = donation.foundationName && donation.foundationName !== '개인';

  // 기부 흐름 단계 정의
  const flowSteps = [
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

  const totalSteps = flowSteps.length;
  const completedSteps = flowSteps.filter((s) => s.completed).length;
  const progressPercentage = totalSteps > 0 ? (completedSteps / totalSteps) * 100 : 0;

  return (
    <article className="card">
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
            marginBottom: '16px',
          }}
        >
          {flowSteps.map((step, index) => (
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
              {index < flowSteps.length - 1 && (
                <div
                  style={{
                    flex: '0 0 auto',
                    width: '24px',
                    height: '2px',
                    backgroundColor: flowSteps[index].completed && flowSteps[index + 1].completed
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

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '14px',
          fontSize: '0.95rem',
          paddingTop: '12px',
          borderTop: '1px solid #f0f0f0',
        }}
      >
        <div>약정 금액: {donation.amount?.toLocaleString?.('ko-KR') || donation.amount}원</div>
        <div
          style={{
            padding: '4px 10px',
            borderRadius: '999px',
            fontSize: '0.8rem',
            backgroundColor: allDone ? '#e3f9e5' : '#fff3cd',
            color: allDone ? '#1b7f3b' : '#856404',
          }}
        >
          {allDone ? '완료 ✅' : '진행 중 ⏳'}
        </div>
      </div>

      {/* 상세 단계 내역 */}
      {donation.stages && donation.stages.length > 0 && (
        <div style={{ display: 'flex', alignItems: 'stretch', gap: '12px', marginBottom: '10px' }}>
          <div
            style={{
              width: '2px',
              background: 'linear-gradient(to bottom, #e0e0e0, #f0f0f0)',
              borderRadius: '999px',
              marginLeft: '4px',
            }}
          />
          <div style={{ flex: 1 }}>
            {donation.stages.map((stage) => (
              <div
                key={stage.key}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '8px',
                  marginBottom: '6px',
                  fontSize: '0.9rem',
                  color: stage.done ? '#222' : '#888',
                  fontWeight: stage.done ? 500 : 400,
                }}
              >
                <span>{stage.done ? '✅' : '⏳'}</span>
                <span>{stage.label}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div style={{ marginTop: '10px', fontSize: '0.8rem', color: '#777' }}>
        마지막 업데이트: {donation.updatedAt}
      </div>
    </article>
  );
}


