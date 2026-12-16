
import Link from "next/link";

export default function Home() {
  return (
    <main
      style={{
        textAlign: "center",
        padding: "30px",
      }}
    >
      <h1>都内展望施設案内</h1>

      <img
        src="/img/jobun01.png"
        alt="全国展望施設"
        style={{
          width: "700px",
          maxWidth: "100%",
          height: "auto",
        }}
      />

      <Link
        href="/list"
        style={{
          fontSize: "18px",
          padding: "10px 30px",
          display: "inline-block",
          textDecoration: "none",
          color: "black",
        }}
      >
        施設一覧を見る
      </Link>

    </main>
  );
}
