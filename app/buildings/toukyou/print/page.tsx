
export default function PrintPage() {
  return (
    <main
      style={{
        width: "100%",
        minHeight: "100vh",
        margin: 0,
        padding: "8px",
        boxSizing: "border-box",
        background: "white",
        textAlign: "center",
      }}
    >
      <h1 style={{ fontSize: "22px", margin: "0 0 8px" }}>
        東京タワー展望台案内
      </h1>

      <img
        src="/img/toukyou03.png"
        alt="東京タワー展望方向案内図"
        style={{
          display: "block",
          width: "100%",
          height: "auto",
          maxWidth: "100%",
          margin: "0 auto",
          objectFit: "contain",
        }}
      />
    </main>
  );
}