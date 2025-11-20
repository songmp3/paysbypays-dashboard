import { useState } from "react";

export default function PieChart({ labels = [], data = [] }) {
  if (!data.length) {
    return <div style={{ textAlign: "center", padding: "30px" }}>데이터 없음</div>;
  }

  const [hoverIndex, setHoverIndex] = useState(null);

  const total = data.reduce((s, v) => s + v, 0);
  let cumulative = 0;

  const colors = ["#4f46e5", "#22c55e", "#f97316"];

  const createArc = (startAngle, endAngle) => {
    const radius = 40;
    const cx = 50;
    const cy = 50;

    const start = {
      x: cx + radius * Math.cos((Math.PI / 180) * startAngle),
      y: cy + radius * Math.sin((Math.PI / 180) * startAngle),
    };

    const end = {
      x: cx + radius * Math.cos((Math.PI / 180) * endAngle),
      y: cy + radius * Math.sin((Math.PI / 180) * endAngle),
    };

    const largeArc = endAngle - startAngle > 180 ? 1 : 0;

    return `M ${start.x} ${start.y} A ${radius} ${radius} 0 ${largeArc} 1 ${end.x} ${end.y}`;
  };

  return (
    <div style={{ position: "relative" }}>
      <svg width="160" height="160" viewBox="0 0 100 100">
        {data.map((value, index) => {
          const startAngle = (cumulative / total) * 360 - 90;
          const endAngle = ((cumulative + value) / total) * 360 - 90;
          cumulative += value;

          return (
            <path
              key={index}
              d={createArc(startAngle, endAngle)}
              stroke={colors[index]}
              strokeWidth={hoverIndex === index ? 16 : 12}  // hover 시 두께 증가
              fill="none"
              strokeLinecap="round"
              onMouseEnter={() => setHoverIndex(index)}
              onMouseLeave={() => setHoverIndex(null)}
              style={{ cursor: "pointer", transition: "0.2s" }}
            />
          );
        })}
      </svg>

      {hoverIndex !== null && (
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            padding: "6px 12px",
            background: "rgba(0,0,0,0.75)",
            color: "white",
            borderRadius: "8px",
            fontSize: "14px",
            pointerEvents: "none",
            whiteSpace: "nowrap",
          }}
        >
          {labels[hoverIndex]}: {data[hoverIndex]}건
        </div>
      )}
    </div>
  );
}