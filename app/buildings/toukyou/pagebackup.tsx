
export default function ToukyouPage() {
  const photos = [
   

    { name: "東京タワー案内 1", file: "toukyou01.png" },
    { name: "東京タワー案内 2", file: "toukyou02.png" },
    { name: "東京タワー案内 3", file: "toukyou03.png" },
  ];


  return (
    <main
      style={{
        padding: "16px",
        maxWidth: "1100px",
        margin: "0 auto",
      }}
    >
      <h1 style={{ textAlign: "center", margin: "0 0 8px" }}>
        東京タワー展望台案内
      </h1>

      <p style={{ textAlign: "center", margin: "0 0 16px" }}>
        ご覧になりたい方向の写真をクリックすると、大きく表示されます。
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
          gap: "12px",
          alignItems: "start",
        }}
      >
        {photos.map((photo) => (
          <a
            key={photo.file}
            href={`/img/${photo.file}`}
            target="_blank"
            rel="noreferrer"
            style={{
              color: "inherit",
              textAlign: "center",
              textDecoration: "none",
            }}
          >
            <img
              src={`/img/${photo.file}`}
              alt={`${photo.name}方向の景色`}
              style={{
                width: "100%",
                height: "auto",
                display: "block",
              }}
            />
            <p style={{ margin: "6px 0 0" }}>
              {photo.name}（クリックで拡大）
            </p>
          </a>
        ))}
      </div>

      <p style={{ textAlign: "center", marginTop: "16px" }}>
        <a href="/list">施設一覧に戻る</a>
      </p>
    </main>
  );
}
