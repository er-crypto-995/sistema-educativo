import { useState } from "react";

function Login({ setAutenticado }) {
  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");

  const ingresar = () => {
    if (usuario === "docente" && password === "1234") {
      setAutenticado(true);
    } else {
      alert("Credenciales incorrectas");
    }
  };

  return (
    <div style={{ 
      display: "flex", 
      flexDirection: "column", 
      alignItems: "center", 
      justifyContent: "center", 
      height: "100vh",
      backgroundColor: "#f4f6f9"
    }}>
      <h2>Ingreso al Sistema Académico</h2>

      <input
        type="text"
        placeholder="Usuario"
        value={usuario}
        onChange={(e) => setUsuario(e.target.value)}
        style={{ padding: "8px", margin: "10px" }}
      />

      <input
        type="password"
        placeholder="Contraseña"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{ padding: "8px", margin: "10px" }}
      />

      <button onClick={ingresar} style={{ padding: "10px 20px" }}>
        Ingresar
      </button>

      <p style={{ marginTop: "15px", fontSize: "14px" }}>
        Usuario: docente | Clave: 1234
      </p>
    </div>
  );
}

export default Login;