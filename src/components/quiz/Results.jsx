import React from "react";

const Results = ({ questions, answers, onRestart }) => {
  const calculateScore = () => {
    let correctAnswers = 0;
    questions.forEach((question, index) => {
      if (answers[index] === question.correctAnswer) {
        correctAnswers++;
      }
    });
    return {
      correct: correctAnswers,
      total: questions.length,
      percentage: Math.round((correctAnswers / questions.length) * 100),
    };
  };

  const score = calculateScore();

  const getResultMessage = () => {
    if (score.percentage >= 80) {
      return {
        title: "¡Excelente!",
        message: "Tienes un gran conocimiento sobre el Museo Parque Angostura.",
        color: "var(--primary-color)",
      };
    } else if (score.percentage >= 60) {
      return {
        title: "¡Muy bien!",
        message: "Tienes buen conocimiento, pero aún hay cosas por descubrir.",
        color: "var(--secondary-color)",
      };
    } else {
      return {
        title: "¡Sigue aprendiendo!",
        message: "Una excelente excusa para visitar el museo y aprender más.",
        color: "var(--accent-color)",
      };
    }
  };

  const resultMessage = getResultMessage();

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto" }}>
      <h2 className="section-title">Resultados del Quiz</h2>

      <div
        className="card"
        style={{ textAlign: "center", marginBottom: "2rem" }}
      >
        <div
          style={{
            width: "150px",
            height: "150px",
            borderRadius: "50%",
            backgroundColor: resultMessage.color,
            color: "white",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 2rem",
            fontSize: "2.5rem",
            fontWeight: "bold",
          }}
        >
          {score.percentage}%
        </div>

        <h3
          style={{
            fontSize: "2rem",
            color: resultMessage.color,
            marginBottom: "1rem",
          }}
        >
          {resultMessage.title}
        </h3>

        <p style={{ fontSize: "1.125rem", marginBottom: "1.5rem" }}>
          {resultMessage.message}
        </p>

        <p
          style={{
            fontSize: "1.25rem",
            fontWeight: "600",
            marginBottom: "2rem",
          }}
        >
          Respondiste correctamente {score.correct} de {score.total} preguntas
        </p>

        <div style={{ display: "flex", gap: "1rem", justifyContent: "center" }}>
          <button onClick={onRestart} className="btn btn-primary">
            Intentar de Nuevo
          </button>
          <a href="/visita" className="btn btn-secondary">
            Planificar Visita
          </a>
        </div>
      </div>

      {/* Revisión de respuestas */}
      <div className="card">
        <h3 style={{ color: "var(--primary-color)", marginBottom: "1.5rem" }}>
          Revisión de Respuestas
        </h3>

        {questions.map((question, index) => {
          const isCorrect = answers[index] === question.correctAnswer;

          return (
            <div
              key={question.id}
              style={{
                marginBottom: "1.5rem",
                paddingBottom: "1.5rem",
                borderBottom:
                  index < questions.length - 1 ? "1px solid #eee" : "none",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  marginBottom: "0.5rem",
                }}
              >
                <div
                  style={{
                    width: "24px",
                    height: "24px",
                    borderRadius: "50%",
                    backgroundColor: isCorrect ? "#28a745" : "#dc3545",
                    color: "white",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginRight: "10px",
                    fontSize: "0.75rem",
                  }}
                >
                  {isCorrect ? "✓" : "✗"}
                </div>
                <p style={{ fontWeight: "600", margin: 0 }}>
                  Pregunta {index + 1}
                </p>
              </div>

              <p style={{ marginBottom: "0.5rem" }}>{question.question}</p>

              <div>
                <p style={{ marginBottom: "0.25rem" }}>
                  <strong>Tu respuesta:</strong>{" "}
                  <span style={{ color: isCorrect ? "#28a745" : "#dc3545" }}>
                    {question.options[answers[index]]}
                  </span>
                </p>
                {!isCorrect && (
                  <p style={{ marginBottom: "0" }}>
                    <strong>Respuesta correcta:</strong>{" "}
                    <span style={{ color: "#28a745" }}>
                      {question.options[question.correctAnswer]}
                    </span>
                  </p>
                )}
              </div>

              {question.explanation && (
                <div
                  style={{
                    marginTop: "0.5rem",
                    padding: "0.5rem",
                    backgroundColor: "#f8f9fa",
                    borderRadius: "4px",
                  }}
                >
                  <p style={{ margin: 0, fontSize: "0.9rem", color: "#666" }}>
                    <strong>Nota:</strong> {question.explanation}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Results;
