
const directions = [
  { name: "北側", file: "1-toukyouN.png", id: "north", left: "42.7%", top: "11.3%" },
  { name: "北東側", file: "2-toukyouN-E.png", id: "northeast", left: "64.8%", top: "21%" },
  { name: "東側", file: "3-toukyouE.png", id: "east", left: "73.7%", top: "44.6%" },
  { name: "南東側", file: "4-tooukyouS-E.png", id: "southeast", left: "64.7%", top: "65.1%" },
  { name: "南側", file: "5-toukyouS.png", id: "south", left: "42.8%", top: "75%" },
  { name: "南西側", file: "6-toukyouS-W.png", id: "southwest", left: "20.3%", top: "64.7%" },
  { name: "西側", file: "7-toukyou W.png", id: "west", left: "11.2%", top: "44.3%" },
  { name: "北西側", file: "8-toukyou N-W.png", id: "northwest", left: "20%", top: "21.2%" },
];

export default function ToukyouPage3() {
  return (
    <main style={{
      textAlign: "center",
      padding: "10px",
      maxWidth: "1200px",
      margin: "0 auto"
    }}>
      <h1>東京タワー方角写真</h1>

      <p style={{ fontSize: "19px" }}>
        写真をクリックしてください
      </p>

      <div style={{
        width: "100%",
        position: "relative",
        margin: "0 auto"
      }}>
        <img
          src="/img/toukyou03.png"
          alt="東京タワー方角写真"
          style={{
            display: "block",
            width: "100%",
            height: "auto"
          }}
        />

        {directions.map((item) => (
          <a
            key={item.id}
                        href={
              `/buildings/toukyou/photo?file=${encodeURIComponent(item.file)}&name=${encodeURIComponent(item.name)}`
            }
            aria-label={item.name}
            title={item.name}
            style={{
              position: "absolute",
              left: item.left,
              top: item.top,
              width: "15%",
              height: "15.4%",
              display: "block",
              cursor: "pointer",
              touchAction: "manipulation"
            }}
          />
        ))}
      </div>

      <div style={{
        marginTop: "20px",
        display: "flex",
        justifyContent: "center",
        gap: "25px"
      }}>
        <a href="/buildings/toukyou/2"
          style={{ fontSize: "19px", padding: "12px" }}>
          前に
        </a>

        <a href="/list"
          style={{ fontSize: "19px", padding: "12px" }}>
          戻る
        </a>
      </div>

      <hr style={{ marginTop: "30px" }} />

      <p style={{ fontSize: "17px" }}>
        写真・掲載内容について
      </p>

      <p style={{ fontSize: "16px" }}>
        写真や掲載内容に訂正・お気づきの点がございましたら、
        下記メールアドレスまでご連絡ください。
      </p>

      <p style={{ fontSize: "17px" }}>
        <a href="mailto:kaza1204aoba@outlook.com">
          kaza1204aoba@outlook.com
        </a>
      </p>
    </main>
  );
}
