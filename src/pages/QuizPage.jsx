import React, { useState } from "react";
import Quiz from "../components/quiz/Quiz";

const QuizPage = () => {
  const [quizStarted, setQuizStarted] = useState(false);

  const handleStartQuiz = () => {
    setQuizStarted(true);
  };

  return (
    <section className="section">
      <div className="container">
        {!quizStarted ? (
          <div
            style={{ maxWidth: "800px", margin: "0 auto", textAlign: "center" }}
          >
            <h2 className="section-title">Quiz Interactivo del Museo</h2>

            <div className="card" style={{ marginBottom: "2rem" }}>
              <p style={{ fontSize: "1.125rem", marginBottom: "1.5rem" }}>
                ¿Cuánto sabes sobre el Museo Parque Angostura? Pon a prueba tus
                conocimientos con nuestro quiz interactivo y descubre datos
                interesantes sobre nuestra historia, colecciones y la Región del
                Biobío.
              </p>

              <div
                style={{
                  backgroundColor: "#f8f9fa",
                  padding: "1.5rem",
                  borderRadius: "var(--radius)",
                  marginBottom: "1.5rem",
                }}
              >
                <h3
                  style={{
                    color: "var(--primary-color)",
                    marginBottom: "1rem",
                  }}
                >
                  Instrucciones:
                </h3>
                <ul style={{ textAlign: "left", listStyle: "none" }}>
                  <li
                    style={{
                      marginBottom: "0.5rem",
                      display: "flex",
                      alignItems: "flex-start",
                    }}
                  >
                    <span
                      style={{
                        color: "var(--secondary-color)",
                        marginRight: "10px",
                      }}
                    >
                      •
                    </span>
                    <span>El quiz consta de 10 preguntas sobre el museo</span>
                  </li>
                  <li
                    style={{
                      marginBottom: "0.5rem",
                      display: "flex",
                      alignItems: "flex-start",
                    }}
                  >
                    <span
                      style={{
                        color: "var(--secondary-color)",
                        marginRight: "10px",
                      }}
                    >
                      •
                    </span>
                    <span>Cada pregunta tiene 4 opciones de respuesta</span>
                  </li>
                  <li
                    style={{
                      marginBottom: "0.5rem",
                      display: "flex",
                      alignItems: "flex-start",
                    }}
                  >
                    <span
                      style={{
                        color: "var(--secondary-color)",
                        marginRight: "10px",
                      }}
                    >
                      •
                    </span>
                    <span>Solo una respuesta es correcta por pregunta</span>
                  </li>
                  <li style={{ display: "flex", alignItems: "flex-start" }}>
                    <span
                      style={{
                        color: "var(--secondary-color)",
                        marginRight: "10px",
                      }}
                    >
                      •
                    </span>
                    <span>
                      Al final verás tu puntaje y podrás revisar las respuestas
                    </span>
                  </li>
                </ul>
              </div>

              <button
                onClick={handleStartQuiz}
                className="btn btn-primary"
                style={{ fontSize: "1.125rem", padding: "15px 40px" }}
              >
                Comenzar Quiz
              </button>
            </div>

            <div className="card">
              <h3
                style={{ color: "var(--primary-color)", marginBottom: "1rem" }}
              >
                ¿Por qué hacer el quiz?
              </h3>
              <p style={{ color: "var(--text-light)" }}>
                Además de poner a prueba tus conocimientos, cada pregunta
                incluye información adicional que te ayudará a conocer mejor
                nuestro museo y planificar tu próxima visita.
              </p>
            </div>
          </div>
        ) : (
          <Quiz onRestart={() => setQuizStarted(false)} />
        )}
      </div>
    </section>
  );
};

export default QuizPage;
