export default function Footer() {
  return (
    <footer
      style={{
        background: "#eee",
        padding: "12px 20px",
        marginTop: 20,
        textAlign: "center"  
      }}
    >
      <small style={{ color: "#000" }}>  
        © {new Date().getFullYear()} Service Manager
      </small>
    </footer>
  );
}

