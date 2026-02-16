function Asistencia({ estudiantes, asistencias, marcarAsistencia }) {
  return (
    <div>
      <h2>Registro de Asistencia</h2>
      {estudiantes.length === 0 && <p>No hay estudiantes registrados.</p>}
      {estudiantes.map((est, index) => (
        <div key={index}>
          <label>
            <input
              type="checkbox"
              checked={asistencias[est] || false}
              onChange={() => marcarAsistencia(est)}
            />
            {est}
          </label>
        </div>
      ))}
    </div>
  );
}

export default Asistencia;