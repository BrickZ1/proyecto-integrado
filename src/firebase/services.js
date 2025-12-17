import {
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
} from "firebase/firestore";
import { db } from "./config";

// ===== SERVICIO DE USUARIOS =====
export const usuariosService = {
  // Crear usuario
  async crearUsuario(usuarioData) {
    try {
      const docRef = await addDoc(collection(db, "usuarios"), {
        ...usuarioData,
        fechaCreacion: new Date().toISOString(),
      });
      return { id: docRef.id, ...usuarioData };
    } catch (error) {
      console.error("Error creando usuario:", error);
      throw error;
    }
  },

  // Obtener todos los usuarios
  async obtenerUsuarios() {
    try {
      const querySnapshot = await getDocs(collection(db, "usuarios"));
      return querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
    } catch (error) {
      console.error("Error obteniendo usuarios:", error);
      throw error;
    }
  },

  // Obtener usuario por ID
  async obtenerUsuarioPorId(id) {
    try {
      const docRef = doc(db, "usuarios", id);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        return { id: docSnap.id, ...docSnap.data() };
      } else {
        return null;
      }
    } catch (error) {
      console.error("Error obteniendo usuario:", error);
      throw error;
    }
  },

  // Actualizar usuario
  async actualizarUsuario(id, datos) {
    try {
      const docRef = doc(db, "usuarios", id);
      await updateDoc(docRef, datos);
      return { id, ...datos };
    } catch (error) {
      console.error("Error actualizando usuario:", error);
      throw error;
    }
  },

  // Eliminar usuario
  async eliminarUsuario(id) {
    try {
      const docRef = doc(db, "usuarios", id);
      await deleteDoc(docRef);
      return true;
    } catch (error) {
      console.error("Error eliminando usuario:", error);
      throw error;
    }
  },
};

// ===== SERVICIO DE PREGUNTAS =====
export const preguntasService = {
  // Crear pregunta
  async crearPregunta(preguntaData, creadorId) {
    try {
      const docRef = await addDoc(collection(db, "preguntas"), {
        ...preguntaData,
        creadorId,
        fechaCreacion: new Date().toISOString(),
        activa: true,
      });
      return { id: docRef.id, ...preguntaData };
    } catch (error) {
      console.error("Error creando pregunta:", error);
      throw error;
    }
  },

  // Obtener todas las preguntas
  async obtenerPreguntas() {
    try {
      const q = query(
        collection(db, "preguntas"),
        orderBy("fechaCreacion", "desc")
      );
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
    } catch (error) {
      console.error("Error obteniendo preguntas:", error);
      throw error;
    }
  },

  // Obtener preguntas activas para el quiz
  async obtenerPreguntasActivas() {
    try {
      const q = query(collection(db, "preguntas"), where("activa", "==", true));
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
    } catch (error) {
      console.error("Error obteniendo preguntas activas:", error);
      throw error;
    }
  },

  // Actualizar pregunta
  async actualizarPregunta(id, datos) {
    try {
      const docRef = doc(db, "preguntas", id);
      await updateDoc(docRef, {
        ...datos,
        fechaActualizacion: new Date().toISOString(),
      });
      return { id, ...datos };
    } catch (error) {
      console.error("Error actualizando pregunta:", error);
      throw error;
    }
  },

  // Eliminar pregunta
  async eliminarPregunta(id) {
    try {
      const docRef = doc(db, "preguntas", id);
      await deleteDoc(docRef);
      return true;
    } catch (error) {
      console.error("Error eliminando pregunta:", error);
      throw error;
    }
  },
};

// ===== SERVICIO DE CONTENIDO =====
export const contenidoService = {
  // Obtener contenido por sección
  async obtenerContenido(seccion) {
    try {
      const docRef = doc(db, "contenido", seccion);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        return { id: docSnap.id, ...docSnap.data() };
      } else {
        // Crear contenido por defecto si no existe
        const contenidoDefault = this.getContenidoDefault(seccion);
        await this.actualizarContenido(seccion, contenidoDefault);
        return { id: seccion, ...contenidoDefault };
      }
    } catch (error) {
      console.error("Error obteniendo contenido:", error);
      throw error;
    }
  },

  // Actualizar contenido
  async actualizarContenido(seccion, datos) {
    try {
      const docRef = doc(db, "contenido", seccion);
      await updateDoc(docRef, {
        ...datos,
        fechaActualizacion: new Date().toISOString(),
      });
      return { id: seccion, ...datos };
    } catch (error) {
      // Si el documento no existe, lo creamos
      if (error.code === "not-found") {
        await setDoc(docRef, {
          ...datos,
          fechaCreacion: new Date().toISOString(),
        });
        return { id: seccion, ...datos };
      }
      console.error("Error actualizando contenido:", error);
      throw error;
    }
  },

  // Contenido por defecto
  getContenidoDefault(seccion) {
    const defaults = {
      home: {
        heroTitle: "Bienvenidos al Museo Parque Angostura",
        heroDescription:
          "Descubre el patrimonio cultural y natural de la Región del Biobío en un entorno único junto al río.",
        aboutTitle: "Nuestra Historia",
        aboutContent:
          "El Museo Parque Angostura es un espacio cultural ubicado en la hermosa Región del Biobío, dedicado a preservar y difundir el patrimonio histórico, cultural y natural de la zona.",
      },
      visit: {
        hoursTitle: "Horarios",
        hoursContent: "Martes a Domingo: 10:00 - 18:00 horas\nLunes: Cerrado",
        pricesTitle: "Tarifas",
        pricesContent:
          "Adultos: $3.000 CLP\nEstudiantes y Adultos Mayores: $1.500 CLP\nNiños (menores de 12 años): Gratis",
      },
      quiz: {
        welcomeTitle: "Quiz Interactivo del Museo",
        welcomeText:
          "¿Cuánto sabes sobre el Museo Parque Angostura? Pon a prueba tus conocimientos con nuestro quiz interactivo y descubre datos interesantes sobre nuestra historia, colecciones y la Región del Biobío.",
        instructions:
          "El quiz consta de 10 preguntas sobre el museo\nCada pregunta tiene 4 opciones de respuesta\nSolo una respuesta es correcta por pregunta\nAl final verás tu puntaje y podrás revisar las respuestas",
      },
    };

    return defaults[seccion] || {};
  },
};

// ===== SERVICIO DE RESULTADOS =====
export const resultadosService = {
  // Guardar resultado del quiz
  saveQuizResult: async (resultData) => {
    try {
      // Generar ID único para esta sesión de quiz
      const sessionId = `quiz-${Date.now()}-${Math.random()
        .toString(36)
        .substr(2, 9)}`;

      const docRef = await addDoc(collection(db, "quizResults"), {
        // Solo nombre, sin email
        userName: resultData.userName || "Visitante",
        userAge: resultData.userAge || null,
        allowDataUsage: resultData.allowDataUsage || false,

        // Datos del quiz
        score: resultData.score || 0,
        totalQuestions: resultData.totalQuestions || 10,
        percentage: resultData.percentage || 0,
        answers: resultData.answers || [],
        timeSpent: resultData.timeSpent || "00:00",
        difficulty: resultData.difficulty || "beginner",

        // Metadatos
        sessionId: sessionId,
        quizVersion: "1.0",
        completedAt: serverTimestamp(),
        date: new Date().toISOString().split("T")[0], // Solo fecha

        // Información técnica (anónima)
        deviceType: getDeviceType(),
        browser: getBrowserName(),
        screenResolution: `${window.screen.width}x${window.screen.height}`,
      });

      return { success: true, id: docRef.id, sessionId: sessionId };
    } catch (error) {
      console.error("Error guardando resultado:", error);
      return { success: false, error: error.message };
    }
  },

  // Obtener todos los resultados
  async obtenerResultados() {
    try {
      const q = query(collection(db, "quizResults"), orderBy("fecha", "desc"));
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
    } catch (error) {
      console.error("Error obteniendo resultados:", error);
      throw error;
    }
  },

  // Obtener estadísticas
  async obtenerEstadisticas() {
    try {
      const resultados = await this.obtenerResultados();

      const totalResultados = resultados.length;
      const promedioPuntaje =
        totalResultados > 0
          ? resultados.reduce((acc, curr) => acc + curr.percentage, 0) /
            totalResultados
          : 0;

      const resultadosHoy = resultados.filter((r) => {
        const fechaResultado = new Date(r.fecha);
        const hoy = new Date();
        return fechaResultado.toDateString() === hoy.toDateString();
      });

      return {
        totalResultados,
        promedioPuntaje: Math.round(promedioPuntaje),
        resultadosHoy: resultadosHoy.length,
        resultadosRecientes: resultados.slice(0, 10),
      };
    } catch (error) {
      console.error("Error obteniendo estadísticas:", error);
      throw error;
    }
  },
};
