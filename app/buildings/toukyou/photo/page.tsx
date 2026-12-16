
"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function PhotoView() {
  const params = useSearchParams();
  const file = params.get("file") || "1-toukyouN.png";
  const name = params.get("name") || "方角写真";

  return (
    <main
      style={{
        width: "100%",
        height: "100dvh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "#111",
        overflow: "hidden",
        padding: "8px",
        boxSizing: "border-box"
      }}
    >
      <h2
        style={{
          color: "white",
          fontSize: "20px",
          margin: "6px 0",
          flexShrink: 0
        }}
      >
        {name}
      </h2>

      <img
        src={`/img/${file}`}
        alt={name}
        style={{
          flex: "1 1 auto",
          minWidth: 0,
          minHeight: 0,
          width: "100%",
          height: "100%",
          maxWidth: "100%",
          maxHeight: "100%",
          objectFit: "contain"
        }}
      />

      <a
        href="/buildings/toukyou/3"
        style={{
          color: "white",
          fontSize: "19px",
          padding: "10px",
          marginTop: "6px",
          flexShrink: 0
        }}
      >
        方角写真へ戻る
      </a>
    </main>
  );
}

export default function PhotoPage() {
  return (
    <Suspense fallback={<p>読み込み中...</p>}>
      <PhotoView />
    </Suspense>
  );
}
