import React, { useState, useEffect } from "react";
import { preguntasService } from "../../firebase/services";

const QuestionManager = () => {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingQuestion, setEditingQuestion] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    question: "",
    options: ["", "", "", ""],
    correctAnswer: 0,
    explanation: "",
    activa: true,
  });

  // Cargar preguntas al iniciar
  useEffect(() => {
    cargarPreguntas();
  }, []);

  const cargarPreguntas = async () => {
    try {
      setLoading(true);
      const preguntas = await preguntasService.obtenerPreguntas();
      setQuestions(preguntas);
    } catch (error) {
      console.error("Error cargando preguntas:", error);
      alert("Error al cargar las preguntas");
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleOptionChange = (index, value) => {
    const newOptions = [...formData.options];
    newOptions[index] = value;
    setFormData((prev) => ({
      ...prev,
      options: newOptions,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.question.trim()) {
      alert("La pregunta es obligatoria");
      return;
    }

    if (formData.options.some((opt) => !opt.trim())) {
      alert("Todas las opciones son obligatorias");
      return;
    }

    try {
      if (editingQuestion) {
        // Editar pregunta existente
        await preguntasService.actualizarPregunta(editingQuestion.id, formData);
        alert("Pregunta actualizada correctamente");
      } else {
        // Agregar nueva pregunta (necesitarías el userId del admin logueado)
        // Por ahora usamos un ID temporal
        await preguntasService.crearPregunta(formData, "admin-id");
        alert("Pregunta agregada correctamente");
      }

      cargarPreguntas();
      handleCancel();
    } catch (error) {
      console.error("Error guardando pregunta:", error);
      alert("Error al guardar la pregunta");
    }
  };

  const handleEdit = (question) => {
    setEditingQuestion(question);
    setFormData({
      question: question.question,
      options: [...question.options],
      correctAnswer: question.correctAnswer,
      explanation: question.explanation || "",
      activa: question.activa !== false,
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("¿Estás seguro de eliminar esta pregunta?")) {
      try {
        await preguntasService.eliminarPregunta(id);
        alert("Pregunta eliminada correctamente");
        cargarPreguntas();
      } catch (error) {
        console.error("Error eliminando pregunta:", error);
        alert("Error al eliminar la pregunta");
      }
    }
  };

  const handleCancel = () => {
    setFormData({
      question: "",
      options: ["", "", "", ""],
      correctAnswer: 0,
      explanation: "",
      activa: true,
    });
    setEditingQuestion(null);
    setShowForm(false);
  };

  if (loading) {
    return (
      <div style={{ textAlign: "center", padding: "2rem" }}>
        <div>Cargando preguntas...</div>
      </div>
    );
  }

  return <div>{/* ... (el resto del componente igual) ... */}</div>;
};

export default QuestionManager;
