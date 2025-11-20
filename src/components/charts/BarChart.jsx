export default function BarChart({ labels = [], data = [] }) {
  const maxValue = Math.max(...data, 1);
  const chartHeight = 200;

  return (
    <svg width="100%" height={chartHeight} style={{ overflow: "visible" }}>
      {data.map((value, index) => {
        const barHeight = (value / maxValue) * (chartHeight - 20);
        const barWidth = 20;
        const gap = 10;
        const x = index * (barWidth + gap);
        const y = chartHeight - barHeight;

        return (
          <g key={index}>
            <rect
              x={x}
              y={y}
              width={barWidth}
              height={barHeight}
              fill="#090195ff"
              rx="3"
            />
            <text
              x={x + barWidth / 2}
              y={chartHeight + 15}
              fontSize="8"
              textAnchor="middle"
              fill="#555"
            >
              {labels[index]?.slice(5)}
            </text>
          </g>
        );
      })}
    </svg>
  );
}