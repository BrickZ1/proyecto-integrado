import React, { useState } from 'react';
import Question from './Question';
import Results from './Results';


// Datos de ejemplo (luego vendrán de Firebase)
const initialQuestions = [
  {
    id: 1,
    question: "¿En qué región de Chile se encuentra el Museo Parque Angostura?",
    options: [
      "Región del Maule",
      "Región del Biobío",
      "Región de Los Lagos",
      "Región de Valparaíso"
    ],
    correctAnswer: 1,
    explanation: "El Museo Parque Angostura se encuentra en la Región del Biobío, específicamente en la zona de la angostura del río Biobío."
  },
  {
    id: 2,
    question: "¿Cuál es la misión principal del museo?",
    options: [
      "Promover el turismo de aventura",
      "Preservar el patrimonio cultural y natural",
      "Vender artesanías locales",
      "Organizar eventos deportivos"
    ],
    correctAnswer: 1,
    explanation: "La misión principal es preservar, investigar y difundir el patrimonio cultural y natural de la Región del Biobío."
  },
  {
    id: 3,
    question: "¿Qué día de la semana está cerrado el museo?",
    options: [
      "Domingo",
      "Martes",
      "Lunes",
      "Sábado"
    ],
    correctAnswer: 2,
    explanation: "El museo está cerrado los días lunes para mantenimiento y preparación de nuevas exposiciones."
  }
];

const Quiz = ({ onRestart }) => {
  const [questions, setQuestions] = useState(initialQuestions);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const handleAnswer = (selectedOption) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = selectedOption;
    setAnswers(newAnswers);

    // Verificar si es la última pregunta
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setQuizCompleted(true);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setQuizCompleted(false);
    onRestart();
  };

  if (quizCompleted) {
    return (
      <Results 
        questions={questions}
        answers={answers}
        onRestart={handleRestart}
      />
    );
  }

  return (
    <div>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        marginBottom: '2rem'
      }}>
        <h2 className="section-title" style={{ margin: 0 }}>Quiz del Museo</h2>
        <div style={{ 
          backgroundColor: 'var(--primary-color)', 
          color: 'white',
          padding: '8px 16px',
          borderRadius: '20px',
          fontWeight: '600'
        }}>
          Pregunta {currentQuestion + 1} de {questions.length}
        </div>
      </div>

      <Question
        question={questions[currentQuestion]}
        questionNumber={currentQuestion}
        selectedAnswer={answers[currentQuestion]}
        onAnswer={handleAnswer}
      />

      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between',
        marginTop: '2rem'
      }}>
        <button
          onClick={handlePrevious}
          disabled={currentQuestion === 0}
          className="btn"
          style={{ 
            opacity: currentQuestion === 0 ? 0.5 : 1,
            cursor: currentQuestion === 0 ? 'not-allowed' : 'pointer'
          }}
        >
          ← Anterior
        </button>
        
        <button
          onClick={() => {
            if (answers[currentQuestion] === undefined) {
              toast.error('Por favor selecciona una respuesta');
            } else if (currentQuestion < questions.length - 1) {
              setCurrentQuestion(currentQuestion + 1);
            } else {
              setQuizCompleted(true);
            }
          }}
          className="btn btn-primary"
        >
          {currentQuestion === questions.length - 1 ? 'Ver Resultados' : 'Siguiente →'}
        </button>
      </div>

      {/* Barra de progreso */}
      <div style={{ 
        marginTop: '3rem',
        height: '10px',
        backgroundColor: '#eee',
        borderRadius: '5px',
        overflow: 'hidden'
      }}>
        <div style={{ 
          width: `${((currentQuestion + 1) / questions.length) * 100}%`,
          height: '100%',
          backgroundColor: 'var(--secondary-color)',
          transition: 'width 0.3s ease'
        }} />
      </div>
    </div>
  );
};

export default Quiz;