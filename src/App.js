
import { useState, useEffect } from "react";

const API = "/api";
const vacio = { IdNumero: "", Nombre: "", Correo: "", Cumpleanios: "" };

function NexaraHeader() {
  return (
   <>
    <div>
        <div style={h.logoContainer}>
            <img
               src="/Logo_Nexara.jpeg"
               alt="Logo Nexara"
               style={{width: "300px", height:"auto"}}
            />
        </div>
    </div>

    <div style={h.wrapper}>
      {/* Nombre y tagline */}
      <div style={h.brand}>
        <span style={h.logo}>Nexara</span>
        <span style={h.tag}>Big Data & Intelligence</span>
      </div>

      {/* Misión y Visión */}
      <div style={h.cards}>
        <div style={h.card}>
          <p style={h.cardTitle}>Misión</p>
          <p style={h.cardText}>
            Facilitar la transición hacia la autonomía operativa mediante el
            despliegue de <strong>Digital Twins</strong> escalables que
            conviertan datos brutos en decisiones inteligentes de alto impacto.
          </p>
        </div>
        <div style={h.card}>
          <p style={h.cardTitle}>Visión</p>
          <p style={h.cardText}>
            Ser la plataforma global líder en{" "}
            <strong>Inteligencia Predictiva</strong>, redefiniendo la eficiencia
            industrial y tecnológica a través de sistemas de auto-optimización
            continua.
          </p>
        </div>
      </div>

      {/* Valores */}
      <div style={h.valoresRow}>
        {[
          {
            icon: "⚙️",
            nombre: "Innovación",
            desc: "Superamos los límites de la IA para resolver problemas complejos de forma disruptiva.",
          },
          {
            icon: "🛡️",
            nombre: "Integridad",
            desc: "Seguridad y transparencia absoluta en el manejo de datos e información estratégica.",
          },
          {
            icon: "⚡",
            nombre: "Agilidad",
            desc: "Capacidad de respuesta inmediata ante entornos operativos altamente volátiles.",
          },
          {
            icon: "🤝",
            nombre: "Colaboración",
            desc: "Sinergia total entre humanos e IA para potenciar el talento organizacional.",
          },
        ].map((v) => (
          <div key={v.nombre} style={h.valor}>
            <span style={h.valorIcon}>{v.icon}</span>
            <p style={h.valorNombre}>{v.nombre}</p>
            <p style={h.valorDesc}>{v.desc}</p>
          </div>
        ))}
      </div>

      <div style={h.divider} />
    </div>
   </>
  );
}

const h = {
  wrapper: {
    background: "#0f1e35",
    color: "#e2e8f0",
    padding: "32px 24px 24px",
    borderRadius: 10,
    marginBottom: 28,
  },
  brand: {
    display: "flex",
    alignItems: "baseline",
    gap: 12,
    marginBottom: 24,
  },
  logo: {
    fontSize: 32,
    fontWeight: 800,
    color: "#38bdf8",
    letterSpacing: "-1px",
  },
  tag: {
    fontSize: 13,
    color: "#94a3b8",
    letterSpacing: "0.05em",
    textTransform: "uppercase",
  },
  cards: {
    display: "flex",
    gap: 16,
    marginBottom: 20,
    flexWrap: "wrap",
  },
  card: {
    flex: 1,
    minWidth: 220,
    background: "#1e3a5f",
    borderRadius: 8,
    padding: "16px 18px",
  },
  cardTitle: {
    margin: "0 0 8px",
    fontSize: 15,
    fontWeight: 700,
    color: "#38bdf8",
  },
  cardText: {
    margin: 0,
    fontSize: 13,
    lineHeight: 1.6,
    color: "#cbd5e1",
  },
  valoresRow: {
    display: "flex",
    gap: 12,
    flexWrap: "wrap",
  },
  valor: {
    flex: 1,
    minWidth: 160,
    background: "#162d4a",
    borderRadius: 8,
    padding: "14px 16px",
  },
  valorIcon: {
    fontSize: 22,
  },
  valorNombre: {
    margin: "6px 0 4px",
    fontSize: 13,
    fontWeight: 700,
    color: "#f1f5f9",
  },
  valorDesc: {
    margin: 0,
    fontSize: 12,
    color: "#94a3b8",
    lineHeight: 1.5,
  },
  divider: {
    height: 1,
    background: "#1e3a5f",
    marginTop: 24,
  },

  logoContainer: {
    background: "#0f1e35",      // mismo color que el panel
    display: "flex",
    justifyContent: "center",   // centra horizontalmente
    alignItems: "center",       // centra verticalmente
    padding: "24px",
    maxWidth:"auto",
    margin: "auto",
    borderRadius: "10px",
  }
};

// ─── Componente principal (sin cambios en la lógica) ───────────────────────
export default function App() {
  const [empleados, setEmpleados] = useState([]);
  const [form, setForm] = useState(vacio);
  const [idSeleccionado, setIdSeleccionado] = useState(null);
  const [busqueda, setBusqueda] = useState("");
  const [tipoBusqueda, setTipoBusqueda] = useState("Nombre");
  const [error, setError] = useState("");

  useEffect(() => {
    cargarTodos();
  }, []);

  async function cargarTodos() {
    const res = await fetch(`${API}/empleados/`);
    setEmpleados(await res.json());
  }

  async function buscar() {
    if (!busqueda) return cargarTodos();
    const rutas = {
      Nombre: `${API}/empleados/Nombre/${busqueda}`,
      IdNumero: `${API}/empleados/IdNumero/${busqueda}`,
      Correo: `${API}/empleados/Correo/${busqueda}`,
    };
    const res = await fetch(rutas[tipoBusqueda]);
    if (res.ok) {
      const data = await res.json();
      setEmpleados(Array.isArray(data) ? data : [data]);
      setError("");
    } else {
      setError("No se encontró el empleado");
      setEmpleados([]);
    }
  }


async function guardar() {
  try {
    const url = idSeleccionado 
      ? `${API}/empleados/${idSeleccionado}`
      : `${API}/empleados/`;
    const method = idSeleccionado ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (!res.ok) {
      const err = await res.json();
      console.log("ERROR del backend:", err);
      console.log("Body que enviamos:", form);             // ← Y ESTO
      setError(`Error ${res.status}: ${JSON.stringify(err.detail)}`);
      return;
    }

    setForm(vacio);
    setIdSeleccionado(null);
    setError("");
    cargarTodos();
  } catch (e) {
    console.log("Error de red:", e);
    setError("Error de conexión");
  }
}


  async function eliminar(id) {
    await fetch(`${API}/empleados/${id}`, { method: "DELETE" });
    setForm(vacio);
    setIdSeleccionado(null);
    cargarTodos();
  }

  function seleccionarEmp(emp) {
    setIdSeleccionado(emp.IdPK);
    setForm({
      Id: emp.IdNumero,
      Nombre: emp.Nombre,
      Correo: emp.Correo,
      Cumpleanios: emp.Cumpleanios,
    });
  }

  function nuevo() {
    setForm(vacio);
    setIdSeleccionado(null);
  }

  return (
    <div style={s.app}>
      {/* ── Sección Nexara ── */}
      <NexaraHeader />

      <h2 style={s.titulo}>Mantenimiento Empleados</h2>

      {/* Barra de búsqueda */}
      <div style={s.busquedaBar}>
        <select
          style={s.select}
          value={tipoBusqueda}
          onChange={(e) => setTipoBusqueda(e.target.value)}
        >
          <option>Nombre</option>
          <option>IdNumero</option>
          <option>Correo</option>
          <option>IdPK</option>
        </select>
        <input
          style={s.inputBus}
          placeholder="Buscar..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && buscar()}
        />
        <button style={s.btnBuscar} onClick={buscar}>
          Buscar
        </button>
        <button
          style={s.btnNeutro}
          onClick={() => {
            setBusqueda("");
            cargarTodos();
          }}
        >
          Limpiar
        </button>
      </div>

      {error && <p style={s.error}>{error}</p>}

      <div style={s.contenido}>
        {/* Tabla */}
        <div style={s.tablaWrap}>
          <table style={s.tabla}>
            <thead>
              <tr>
                {["PK", "IdNumero", "Nombre", "Correo", "Cumpleaños"].map(
                  (h) => (
                    <th key={h} style={s.th}>
                      {h}
                    </th>
                  )
                )}
              </tr>
            </thead>
            <tbody>
              {empleados.map((emp) => (
                <tr
                  key={emp.IdPK}
                  style={{
                    ...s.tr,
                    background:
                      idSeleccionado === emp.IdPK ? "#dbeafe" : "white",
                  }}
                  onClick={() => seleccionarEmp(emp)}
                >
                  <td style={s.td}>{emp.IdPK}</td>
                  <td style={s.td}>{emp.IdNumero}</td>
                  <td style={s.td}>{emp.Nombre}</td>
                  <td style={s.td}>{emp.Correo}</td>
                  <td style={s.td}>{emp.Cumpleanios}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div style={s.botonesTabla}>
            <button style={s.btnNuevo} onClick={nuevo}>
              Nuevo
            </button>
            <button
              style={s.btnEliminar}
              onClick={() => idSeleccionado && eliminar(idSeleccionado)}
              disabled={!idSeleccionado}
            >
              Borrar
            </button>
          </div>
        </div>

        {/* Formulario lateral */}
        <div style={s.formulario}>
          <label style={s.label}>Número Identificación</label>
          <input
            style={s.input}
            value={form.IdNumero}
            onChange={(e) => setForm({ ...form, IdNumero: e.target.value })}
          />

          <label style={s.label}>Nombre</label>
          <input
            style={s.input}
            value={form.Nombre}
            onChange={(e) => setForm({ ...form, Nombre: e.target.value })}
          />

          <label style={s.label}>Correo Electrónico</label>
          <input
            style={s.input}
            value={form.Correo}
            onChange={(e) => setForm({ ...form, Correo: e.target.value })}
          />

          <label style={s.label}>Cumpleaños</label>
          <input
            style={s.input}
            type="date"
            value={form.Cumpleanios}
            onChange={(e) =>
              setForm({ ...form, Cumpleanios: e.target.value })
            }
          />

          <button style={s.btnGrabar} onClick={guardar}>
            {idSeleccionado ? "Actualizar" : "Grabar"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Estilos originales (sin cambios) ─────────────────────────────────────
const s = {
  app:          { fontFamily: "sans-serif", padding: "0 auto", maxWidth: 1100, padding: "0 16px", boxSizing: "border-box", width:"100%"},
  titulo:       { marginBottom: 16, color: "#1e3a5f" },
  busquedaBar:  { display: "flex", gap: 8, marginBottom: 12, alignItems: "center" },
  select:       { padding: "6px 8px", borderRadius: 4, border: "1px solid #ccc" },
  inputBus:     { flex: 1, padding: "6px 10px", borderRadius: 4, border: "1px solid #ccc" },
  btnBuscar:    { padding: "6px 16px", background: "#1e3a5f", color: "white", border: "none", borderRadius: 4, cursor: "pointer" },
  btnNeutro:    { padding: "6px 16px", background: "#6b7280", color: "white", border: "none", borderRadius: 4, cursor: "pointer" },
  error:        { color: "red", marginBottom: 8 },
  contenido:    { display: "flex", gap: 24 },
  tablaWrap:    { flex: 1 },
  tabla:        { width: "100%", borderCollapse: "collapse", border: "1px solid #ddd" },
  th:           { background: "#1e3a5f", color: "white", padding: "8px 12px", textAlign: "left" },
  tr:           { cursor: "pointer", borderBottom: "1px solid #eee" },
  td:           { padding: "7px 12px" },
  botonesTabla: { display: "flex", gap: 8, marginTop: 12 },
  btnNuevo:     { padding: "6px 20px", background: "#2563eb", color: "white", border: "none", borderRadius: 4, cursor: "pointer" },
  btnEliminar:  { padding: "6px 20px", background: "#dc2626", color: "white", border: "none", borderRadius: 4, cursor: "pointer" },
  formulario:   { width: 260, display: "flex", flexDirection: "column", gap: 8 },
  label:        { fontSize: 13, color: "#374151", fontWeight: 600 },
  input:        { padding: "6px 10px", borderRadius: 4, border: "1px solid #ccc", fontSize: 14 },
  btnGrabar:    { marginTop: 8, padding: "8px", background: "#16a34a", color: "white", border: "none", borderRadius: 4, cursor: "pointer", fontWeight: 600 },
};
