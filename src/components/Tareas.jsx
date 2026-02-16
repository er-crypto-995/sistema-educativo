function Tareas({ tareas, nuevaTarea, setNuevaTarea, agregarTarea }) {
  return (
    <div>
      <h2>Gestión de Tareas</h2>
      <input
        type="text"
        value={nuevaTarea}
        onChange={(e) => setNuevaTarea(e.target.value)}
        placeholder="Nueva tarea"
        style={{ padding: "8px", marginRight: "10px" }}
      />
      <button onClick={agregarTarea}>Agregar</button>

      <ul style={{ marginTop: "20px" }}>
        {tareas.map((t, index) => (
          <li key={index}>{t}</li>
        ))}
      </ul>
    </div>
  );
}

export default Tareas;