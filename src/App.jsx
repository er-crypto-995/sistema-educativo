import { useState, useEffect } from "react";
import { db } from "./firebase";
import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  onSnapshot
} from "firebase/firestore";

function App() {

  const [autenticado, setAutenticado] = useState(false);
  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");

  const [seccion, setSeccion] = useState("dashboard");

  const [estudiantes, setEstudiantes] = useState([]);
  const [nuevoEstudiante, setNuevoEstudiante] = useState("");
  const [editandoEstudiante, setEditandoEstudiante] = useState(null);

  const [tareas, setTareas] = useState([]);
  const [nuevaTarea, setNuevaTarea] = useState("");
  const [editandoTarea, setEditandoTarea] = useState(null);

  const hoy = new Date().toISOString().split("T")[0];

  // =============================
  // CONEXIÓN EN TIEMPO REAL FIREBASE
  // =============================

  useEffect(() => {

    const unsubEstudiantes = onSnapshot(
      collection(db, "estudiantes"),
      (snapshot) => {
        const lista = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setEstudiantes(lista);
      }
    );

    const unsubTareas = onSnapshot(
      collection(db, "tareas"),
      (snapshot) => {
        const lista = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setTareas(lista);
      }
    );

    return () => {
      unsubEstudiantes();
      unsubTareas();
    };

  }, []);

  const ingresar = () => {
    if (usuario === "docente" && password === "1234") {
      setAutenticado(true);
    } else {
      alert("Credenciales incorrectas");
    }
  };

  const cerrarSesion = () => {
    setAutenticado(false);
  };

  // =============================
  // CRUD ESTUDIANTES
  // =============================

  const guardarEstudiante = async () => {
    if (!nuevoEstudiante.trim()) return;

    if (editandoEstudiante) {
      await updateDoc(doc(db, "estudiantes", editandoEstudiante), {
        nombre: nuevoEstudiante
      });
      setEditandoEstudiante(null);
    } else {
      await addDoc(collection(db, "estudiantes"), {
        nombre: nuevoEstudiante,
        asistencias: {}
      });
    }

    setNuevoEstudiante("");
  };

  const eliminarEstudiante = async (id) => {
    await deleteDoc(doc(db, "estudiantes", id));
  };

  const editarEstudiante = (est) => {
    setNuevoEstudiante(est.nombre);
    setEditandoEstudiante(est.id);
  };

  // =============================
  // CRUD TAREAS
  // =============================

  const guardarTarea = async () => {
    if (!nuevaTarea.trim()) return;

    if (editandoTarea) {
      await updateDoc(doc(db, "tareas", editandoTarea), {
        descripcion: nuevaTarea
      });
      setEditandoTarea(null);
    } else {
      await addDoc(collection(db, "tareas"), {
        descripcion: nuevaTarea,
        fecha: hoy
      });
    }

    setNuevaTarea("");
  };

  const eliminarTarea = async (id) => {
    await deleteDoc(doc(db, "tareas", id));
  };

  const editarTarea = (t) => {
    setNuevaTarea(t.descripcion);
    setEditandoTarea(t.id);
  };

  // =============================
  // ASISTENCIA
  // =============================

  const marcarAsistencia = async (id, asistenciasActuales) => {

    const nuevaAsistencia = {
      ...asistenciasActuales,
      [hoy]: !asistenciasActuales?.[hoy]
    };

    await updateDoc(doc(db, "estudiantes", id), {
      asistencias: nuevaAsistencia
    });
  };

  // =============================
  // ESTADÍSTICAS
  // =============================

  const totalAsistencias = estudiantes.reduce((acc, est) => {
    const asistencias = est.asistencias || {};
    return acc + Object.values(asistencias).filter(v => v).length;
  }, 0);

  const totalFaltas = estudiantes.reduce((acc, est) => {
    const asistencias = est.asistencias || {};
    const total = Object.keys(asistencias).length;
    const presentes = Object.values(asistencias).filter(v => v).length;
    return acc + (total - presentes);
  }, 0);

  if (!autenticado) {
    return (
      <div style={estilos.loginContainer}>
        <div style={estilos.loginBox}>
          <h2>Sistema Académico – Trabajo Final 2026</h2>
          <input placeholder="Usuario" value={usuario} onChange={(e)=>setUsuario(e.target.value)} style={estilos.input}/>
          <input type="password" placeholder="Contraseña" value={password} onChange={(e)=>setPassword(e.target.value)} style={estilos.input}/>
          <button onClick={ingresar} style={estilos.botonPrincipal}>Ingresar</button>
        </div>
      </div>
    );
  }

  return (
    <div style={estilos.container}>
      <header style={estilos.header}>
        <h1>Sistema Académico – Trabajo Final 2026</h1>
        <button onClick={cerrarSesion} style={estilos.botonSecundario}>Cerrar Sesión</button>
      </header>

      <nav style={estilos.nav}>
        <button onClick={()=>setSeccion("dashboard")}>Dashboard</button>
        <button onClick={()=>setSeccion("estudiantes")}>Estudiantes</button>
        <button onClick={()=>setSeccion("asistencia")}>Asistencia</button>
        <button onClick={()=>setSeccion("tareas")}>Tareas</button>
      </nav>

      <main style={estilos.main}>

        {seccion==="dashboard" && (
          <div style={estilos.grid}>
            <div style={estilos.card}><h3>Total Estudiantes</h3><p style={estilos.numero}>{estudiantes.length}</p></div>
            <div style={estilos.card}><h3>Total Asistencias</h3><p style={estilos.numero}>{totalAsistencias}</p></div>
            <div style={estilos.card}><h3>Total Faltas</h3><p style={estilos.numero}>{totalFaltas}</p></div>
          </div>
        )}

        {seccion==="estudiantes" && (
          <div>
            <h2>Gestión de Estudiantes</h2>
            <input value={nuevoEstudiante} onChange={(e)=>setNuevoEstudiante(e.target.value)} style={estilos.input}/>
            <button onClick={guardarEstudiante} style={estilos.botonPrincipal}>
              {editandoEstudiante?"Actualizar":"Agregar"}
            </button>

            <ul>
              {estudiantes.map(est=>(
                <li key={est.id}>
                  {est.nombre}
                  <button onClick={()=>editarEstudiante(est)}>✏</button>
                  <button onClick={()=>eliminarEstudiante(est.id)}>🗑</button>
                </li>
              ))}
            </ul>
          </div>
        )}

        {seccion==="asistencia" && (
          <div>
            <h2>Registro de Asistencia</h2>
            <p><strong>Fecha:</strong> {hoy}</p>
            {estudiantes.map(est=>(
              <div key={est.id}>
                <label>
                  <input type="checkbox"
                    checked={est.asistencias?.[hoy]||false}
                    onChange={()=>marcarAsistencia(est.id, est.asistencias)}
                  />
                  {est.nombre}
                </label>
              </div>
            ))}
          </div>
        )}

        {seccion==="tareas" && (
          <div>
            <h2>Gestión de Tareas</h2>
            <input value={nuevaTarea} onChange={(e)=>setNuevaTarea(e.target.value)} style={estilos.input}/>
            <button onClick={guardarTarea} style={estilos.botonPrincipal}>
              {editandoTarea?"Actualizar":"Agregar"}
            </button>

            <ul>
              {tareas.map(t=>(
                <li key={t.id}>
                  {t.descripcion} - {t.fecha}
                  <button onClick={()=>editarTarea(t)}>✏</button>
                  <button onClick={()=>eliminarTarea(t.id)}>🗑</button>
                </li>
              ))}
            </ul>
          </div>
        )}

      </main>
    </div>
  );
}

const estilos={
  container:{fontFamily:"Arial",background:"#f4f6f9",minHeight:"100vh"},
  header:{background:"#1e3a8a",color:"white",padding:"20px",display:"flex",justifyContent:"space-between"},
  nav:{padding:"10px",background:"#e2e8f0",display:"flex",gap:"10px"},
  main:{padding:"20px"},
  input:{padding:"8px",marginRight:"10px"},
  botonPrincipal:{padding:"8px 15px",background:"#2563eb",color:"white",border:"none",cursor:"pointer"},
  botonSecundario:{padding:"8px 15px",background:"#dc2626",color:"white",border:"none",cursor:"pointer"},
  loginContainer:{display:"flex",justifyContent:"center",alignItems:"center",height:"100vh",background:"#f4f6f9"},
  loginBox:{background:"white",padding:"30px",borderRadius:"10px"},
  grid:{display:"flex",gap:"20px"},
  card:{background:"white",padding:"20px",borderRadius:"10px",flex:1},
  numero:{fontSize:"28px",fontWeight:"bold"}
};

export default App;