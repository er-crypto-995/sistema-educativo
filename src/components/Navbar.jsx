function Navbar({ setSeccion }) {
  return (
    <nav style={{ padding: "15px", backgroundColor: "#e2e8f0" }}>
      <button onClick={() => setSeccion("inicio")} style={{ marginRight: "10px" }}>Inicio</button>
      <button onClick={() => setSeccion("estudiantes")} style={{ marginRight: "10px" }}>Estudiantes</button>
      <button onClick={() => setSeccion("asistencia")} style={{ marginRight: "10px" }}>Asistencia</button>
      <button onClick={() => setSeccion("tareas")}>Tareas</button>
    </nav>
  );
}

export default Navbar;