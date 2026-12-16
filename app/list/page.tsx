
export default function ListPage() {
  return (
    <main
      style={{
        textAlign: "center",
        padding: "30px",
      }}
    >
      <h1>施設一覧</h1>

      <p>都内の高層ビル・展望施設一覧です。</p>

      <div style={{ position: "relative", display: "inline-block" }}>
        <img
          src="/img/ichiran.png"
          alt="施設一覧"
          style={{
            maxWidth: "100%",
            height: "auto",
            display: "block",
          }}
        />

        <a
          href="/buildings/toukyou"
          aria-label="東京タワー展望台の案内"
          style={{
            position: "absolute",
            left: "8%",
            top: "4%",
            width: "55%",
            height: "8%",
            display: "block",
            cursor: "pointer",
            zIndex: 2,
            touchAction: "manipulation",
          }}
        />
      </div>
    </main>
  );
}
