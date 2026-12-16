
export default function ToukyouPage() {
  return (
    <main style={{
      textAlign: "center",
      padding: "10px",
      maxWidth: "1200px",
      margin: "0 auto"
    }}>
      <h1>東京タワー展望台案内</h1>

      <img
        src="/img/toukyou01.png"
        alt="東京タワー案内-1"
        style={{
          display: "block",
          width: "100%",
          height: "auto"
        }}
      />

      <p style={{ marginTop: "20px" }}>
        <a href="/buildings/toukyou/2"
          style={{
            display: "inline-block",
            padding: "14px 35px",
            fontSize: "20px",
            background: "#eeeeee",
            color: "#000000",
            border: "1px solid #888888",
            borderRadius: "6px",
            textDecoration: "none"
          }}>
          次へ
        </a>
      </p>
    </main>
  );
}
