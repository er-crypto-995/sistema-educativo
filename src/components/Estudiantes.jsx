function Estudiantes({ estudiantes, nuevoEstudiante, setNuevoEstudiante, agregarEstudiante }) {
  return (
    <div>
      <h2>Gestión de Estudiantes</h2>
      <input
        type="text"
        value={nuevoEstudiante}
        onChange={(e) => setNuevoEstudiante(e.target.value)}
        placeholder="Nombre del estudiante"
        style={{ padding: "8px", marginRight: "10px" }}
      />
      <button onClick={agregarEstudiante}>Agregar</button>

      <ul style={{ marginTop: "20px" }}>
        {estudiantes.map((est, index) => (
          <li key={index}>{est}</li>
        ))}
      </ul>
    </div>
  );
}

export default Estudiantes;