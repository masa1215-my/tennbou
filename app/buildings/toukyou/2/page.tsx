
export default function ToukyouPage2() {
  return (
    <main style={{
      textAlign: "center",
      padding: "10px",
      maxWidth: "1200px",
      margin: "0 auto"
    }}>
      <h1>東京タワー展望台案内</h1>

      <img
        src="/img/toukyou02.png"
        alt="東京タワー案内-2"
        style={{
          display: "block",
          width: "100%",
          height: "auto"
        }}
      />

      <p style={{ marginTop: "20px" }}>
        <a href="/buildings/toukyou"
          style={{
            display: "inline-block",
            padding: "14px 25px",
            fontSize: "20px",
            background: "#eeeeee",
            color: "#000000",
            border: "1px solid #888888",
            borderRadius: "6px",
            textDecoration: "none"
          }}>
          前へ　
        </a>

        <a href="/buildings/toukyou/3"
          style={{
            display: "inline-block",
            padding: "14px 25px",
            marginLeft: "10px",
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
