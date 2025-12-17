import React from 'react';

const Question = ({ question, questionNumber, selectedAnswer, onAnswer }) => {
  const isAnswered = selectedAnswer !== undefined;

  return (
    <div className="card">
      <h3 style={{ 
        fontSize: '1.5rem', 
        color: 'var(--primary-color)', 
        marginBottom: '1.5rem',
        lineHeight: '1.4'
      }}>
        {question.question}
      </h3>

      <div style={{ marginBottom: '2rem' }}>
        {question.options.map((option, index) => {
          const isSelected = selectedAnswer === index;
          let backgroundColor = '#f8f9fa';
          
          if (isSelected) {
            backgroundColor = '#e8f4ff';
          }

          return (
            <div
              key={index}
              onClick={() => onAnswer(index)}
              style={{
                padding: '1rem',
                marginBottom: '0.75rem',
                backgroundColor,
                border: `2px solid ${isSelected ? 'var(--primary-color)' : '#ddd'}`,
                borderRadius: 'var(--radius)',
                cursor: 'pointer',
                transition: 'var(--transition)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <div style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  border: `2px solid ${isSelected ? 'var(--primary-color)' : '#999'}`,
                  marginRight: '1rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {isSelected && (
                    <div style={{
                      width: '12px',
                      height: '12px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--primary-color)'
                    }} />
                  )}
                </div>
                <span style={{ fontSize: '1.125rem' }}>{option}</span>
              </div>
            </div>
          );
        })}
      </div>

      {isAnswered && question.explanation && (
        <div style={{ 
          backgroundColor: '#f0f7f0',
          padding: '1rem',
          borderRadius: 'var(--radius)',
          borderLeft: '4px solid var(--primary-color)'
        }}>
          <p style={{ margin: 0, color: '#2c5530' }}>
            <strong>Sabías que:</strong> {question.explanation}
          </p>
        </div>
      )}
    </div>
  );
};

export default Question;