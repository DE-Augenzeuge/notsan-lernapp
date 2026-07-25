function App() {
  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      textAlign: "center",
      fontFamily: "sans-serif",
      backgroundColor: "#f5f7fa"
    }}>
      <h1 style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>
        NotSan Lern-App
      </h1>
      <p style={{ color: "#555", marginBottom: "2rem" }}>
        Übe für deine Ausbildung – jederzeit und überall
      </p>

      <button style={{
        padding: "1rem 2rem",
        fontSize: "1.1rem",
        borderRadius: "12px",
        border: "none",
        backgroundColor: "#2563eb",
        color: "white",
        cursor: "pointer"
      }}>
        Lernen starten
      </button>
    </div>
  );
}

export default App;
