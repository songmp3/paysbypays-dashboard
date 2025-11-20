import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend
);

export default function LineChart({ payments }) {
  if (!payments || payments.length === 0) {
    return <div style={{ padding: "20px", textAlign: "center" }}>데이터 없음</div>;
  }

  // 날짜별 매출 합산
  const dailyMap = new Map();

  payments.forEach((p) => {
    const date = p.paymentAt?.slice(0, 10); // YYYY-MM-DD 형식
    if (!date) return;
    const prev = dailyMap.get(date) || 0;
    dailyMap.set(date, prev + (p.amount || 0));
  });

  // 날짜 오름차순 정렬
  const sorted = Array.from(dailyMap.entries()).sort((a, b) =>
    a[0] > b[0] ? 1 : -1
  );

  const labels = sorted.map(([date]) => date);
  const data = sorted.map(([_, amount]) => amount);

  const chartData = {
    labels,
    datasets: [
      {
        label: "일별 매출액",
        data,
        borderColor: "#4f46e5",
        backgroundColor: "rgba(79, 70, 229, 0.2)",
        borderWidth: 2,
        pointRadius: 3,
        fill: true,
        tension: 0.3,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (context) =>
            "₩" + context.parsed.y.toLocaleString("ko-KR"),
        },
      },
    },
    scales: {
      y: {
        ticks: {
          callback: (value) =>
            "₩" + value.toLocaleString("ko-KR"),
        },
      },
    },
  };

  return (
    <div style={{ width: "100%", height: "260px" }}>
      <Line data={chartData} options={options} />
    </div>
  );
}