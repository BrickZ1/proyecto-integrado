import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebase/config";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../../firebase/config";

const AdminLogin = ({ login }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      // 1. Autenticar con Firebase
      const userCredential = await signInWithEmailAndPassword(
        auth,
        formData.email,
        formData.password
      );

      const firebaseUser = userCredential.user;

      // 2. Verificar si es administrador en Firestore
      const userDoc = await getDoc(doc(db, "usuarios", firebaseUser.uid));

      if (!userDoc.exists()) {
        setError("No tienes permisos de administrador");
        await auth.signOut();
        setLoading(false);
        return;
      }

      const userData = userDoc.data();

      if (userData.rol !== "admin" && userData.rol !== "editor") {
        setError("No tienes permisos de administrador");
        await auth.signOut();
        setLoading(false);
        return;
      }

      // 3. Login exitoso
      login({
        uid: firebaseUser.uid,
        name: userData.nombre || firebaseUser.email.split("@")[0],
        email: firebaseUser.email,
        role: userData.rol,
      });

      navigate("/admin/dashboard");
    } catch (error) {
      console.error("Error de login:", error);

      // Mensajes de error amigables
      switch (error.code) {
        case "auth/invalid-credential":
        case "auth/wrong-password":
        case "auth/user-not-found":
          setError("Credenciales incorrectas");
          break;
        case "auth/too-many-requests":
          setError("Demasiados intentos. Intenta más tarde");
          break;
        case "auth/network-request-failed":
          setError("Error de conexión. Verifica tu internet");
          break;
        default:
          setError("Error al iniciar sesión. Intenta nuevamente");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "70vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
      }}
    >
      <div
        style={{
          maxWidth: "500px",
          width: "100%",
          textAlign: "center",
        }}
      >
        <div style={{ marginBottom: "2rem" }}>
          <h2 style={{ color: "#2c5530", marginBottom: "0.5rem" }}>
            Panel de Administración
          </h2>
          <p style={{ color: "#666" }}>
            Acceso exclusivo para administradores del Museo Parque Angostura
          </p>
        </div>

        <div
          style={{
            background: "white",
            borderRadius: "8px",
            padding: "2rem",
            boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
          }}
        >
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: "1.5rem" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "0.5rem",
                  fontWeight: "500",
                  textAlign: "left",
                }}
              >
                Correo Electrónico
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                style={{
                  width: "100%",
                  padding: "12px",
                  border: `2px solid ${error ? "#dc3545" : "#ddd"}`,
                  borderRadius: "8px",
                  fontSize: "1rem",
                }}
                placeholder="admin@museo.cl"
                required
                disabled={loading}
              />
            </div>

            <div style={{ marginBottom: "1.5rem" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "0.5rem",
                  fontWeight: "500",
                  textAlign: "left",
                }}
              >
                Contraseña
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                style={{
                  width: "100%",
                  padding: "12px",
                  border: `2px solid ${error ? "#dc3545" : "#ddd"}`,
                  borderRadius: "8px",
                  fontSize: "1rem",
                }}
                placeholder="••••••••"
                required
                disabled={loading}
              />
            </div>

            {error && (
              <div
                style={{
                  padding: "10px",
                  backgroundColor: "#f8d7da",
                  color: "#721c24",
                  borderRadius: "4px",
                  marginBottom: "1rem",
                  textAlign: "left",
                }}
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              style={{
                width: "100%",
                padding: "15px",
                backgroundColor: "#2c5530",
                color: "white",
                border: "none",
                borderRadius: "4px",
                fontSize: "1rem",
                cursor: loading ? "not-allowed" : "pointer",
                opacity: loading ? 0.7 : 1,
              }}
              disabled={loading}
            >
              {loading ? "Iniciando sesión..." : "Iniciar Sesión"}
            </button>
          </form>

          <div
            style={{
              marginTop: "1.5rem",
              paddingTop: "1.5rem",
              borderTop: "1px solid #eee",
              fontSize: "0.875rem",
              color: "#666",
            }}
          >
            <p style={{ marginBottom: "0.5rem" }}>
              <strong>Nota:</strong> Solo usuarios registrados como
              administradores pueden acceder.
            </p>
          </div>
        </div>

        <div style={{ marginTop: "2rem" }}>
          <a
            href="/"
            style={{
              color: "#2c5530",
              textDecoration: "none",
            }}
          >
            ← Volver al Inicio
          </a>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
