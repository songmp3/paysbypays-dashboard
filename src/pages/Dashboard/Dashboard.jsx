    import { useEffect, useState } from "react";
    import "../../css/dashboard.css";
    import "../../css/page-title.css";
    import BarChart from "../../components/charts/BarChart";
    import PieChart from "../../components/charts/PieChart";

    import { fetchPaymentsList } from "../../services/payments"; 

    export default function Dashboard() {
    const [payments, setPayments] = useState([]);
    const [loading, setLoading] = useState(true);

        useEffect(() => {
        loadPayments();
        }, []);

    const loadPayments = async () => {
    try {
        const data = await fetchPaymentsList();
        console.log("📌 실제 서버에서 받은 응답:", data);
        setPayments(data);
    } finally {
        setLoading(false);
    }
    };


    if (loading) return <div className="dashboard-loading">불러오는 중…</div>;

    const todayStr = new Date().toISOString().slice(0, 10);
    const todayPayments = payments.filter((p) => p.paymentAt.startsWith(todayStr));

    const todayCount = todayPayments.length > 0
    ? todayPayments.length
    : 12; // 목업 12건

    const todayAmount = todayPayments.length > 0
    ? todayPayments.reduce((sum, p) => sum + p.amount, 0)
    : 123000; // 목업 12만3000원
    const successCount = payments.filter(p => p.status === "SUCCESS").length;
    const failCount = payments.filter(p => p.status !== "SUCCESS").length;

    const recentPayments = [...payments]
        .sort((a, b) => new Date(b.paymentAt) - new Date(a.paymentAt))
        .slice(0, 5);

    const monthAgo = new Date();
        monthAgo.setDate(monthAgo.getDate() - 30);

    const monthlyPayments = payments.filter(
        (p) => new Date(p.paymentAt) >= monthAgo
    );

    const payTypeCount = {
        DEVICE: monthlyPayments.filter(p => p.payType === "DEVICE").length,
        MOBILE: monthlyPayments.filter(p => p.payType === "MOBILE").length,
        ONLINE: monthlyPayments.filter(p => p.payType === "ONLINE").length,
    };

    //한달 매출로 수정
    const dateMap = {};
        for (let i = 0; i < 30; i++) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        dateMap[d.toISOString().slice(0, 10)] = 0;
    }
    payments.forEach((p) => {
        const key = p.paymentAt.slice(0, 10);
        if (dateMap[key] !== undefined) dateMap[key] += Number(p.amount) || 0;
    });

    const labels = Object.keys(dateMap).reverse();
    const values = Object.values(dateMap).reverse();

    return (
        <div className="dashboard-page">

        <div className="dashboard-header">
            <div>
            <h2 className="page-title">대시보드</h2>
            <p className="dashboard-subtitle">최근 결제 현황과 실시간 지표</p>
            </div>
            <div className="dashboard-header-badge">LIVE</div>
        </div>

        <div className="dashboard-cards">
            <div className="dashboard-card">
            <span className="dashboard-card__label">오늘 결제 금액</span>
            <span className="dashboard-card__value">{todayAmount.toLocaleString()}원</span>
            <span className="dashboard-card__pill pill-blue">총 매출</span>
            </div>

            <div className="dashboard-card">
            <span className="dashboard-card__label">오늘 결제 건수</span>
            <span className="dashboard-card__value">{todayCount}건</span>
            <span className="dashboard-card__pill pill-green">건수</span>
            </div>

            <div className="dashboard-card">
            <span className="dashboard-card__label">성공 건수</span>
            <span className="dashboard-card__value">{successCount}</span>
            <span className="dashboard-card__pill pill-green">SUCCESS</span>
            </div>

            <div className="dashboard-card">
            <span className="dashboard-card__label">실패 건수</span>
            <span className="dashboard-card__value">{failCount}</span>
            <span className="dashboard-card__pill pill-red">FAILED</span>
            </div>
        </div>

        <div className="dashboard-row">

            <div className="dashboard-panel">
                <div className="dashboard-panel__header">
                <h2>최근 한 달 매출 추이</h2>
                <span className="dashboard-panel__tag">
                    {labels[0]} ~ {labels[labels.length - 1]}
                </span>
                </div>

                <div className="dashboard-panel__body dashboard-panel__body--chart">
                <BarChart labels={labels} data={values} />
                </div>
            </div>

            <div className="dashboard-panel">
            <div className="dashboard-panel__header">
                <h2>결제 수단 비율</h2>
                <span className="dashboard-panel__tag">비중</span>
            </div>

            <div className="dashboard-panel__body dashboard-panel__body--chart">
                <PieChart
                labels={["DEVICE", "MOBILE", "ONLINE"]}
                data={[
                    payTypeCount.DEVICE,
                    payTypeCount.MOBILE,
                    payTypeCount.ONLINE,
                ]}
                />
            </div>
            </div>

        </div>

        <div className="dashboard-panel dashboard-panel--full">
            <div className="dashboard-panel__header">
            <h2>최근 결제 내역</h2>
            <span className="dashboard-panel__tag">최신 5건</span>
            </div>

            <table className="dashboard-recent-table">
                <thead>
                    <tr>
                    <th>상태</th>
                    <th>가맹점 코드</th>
                    <th>결제 수단</th>
                    <th>금액</th>
                    <th>결제 일시</th>
                    </tr>
                </thead>
                <tbody>
                {recentPayments.map((p) => (
                    <tr key={p.paymentCode}>
                    <td style={{ textAlign: "center" }}>
                        <span
                        className={
                            p.status === "SUCCESS"
                            ? "recent-status recent-status--success"
                            : p.status === "CANCELLED"
                            ? "recent-status recent-status--pending"
                            : "recent-status recent-status--failed"
                        }
                        >
                        {p.status}
                        </span>
                    </td>

                    <td style={{ textAlign: "center" }}>
                        {p.mchtCode}
                    </td>

                    <td style={{ textAlign: "center" }}>
                        {p.payType}
                    </td>

                    <td style={{ textAlign: "center" }}>
                        {Number(p.amount).toLocaleString("ko-KR")}원
                    </td>

                    <td style={{ textAlign: "center" }}>
                        {new Date(p.paymentAt)
                        .toLocaleString("ko-KR", {
                            year: "numeric",
                            month: "2-digit",
                            day: "2-digit",
                            hour: "2-digit",
                            minute: "2-digit",
                            hour12: false,
                        })
                        .replace(/\. /g, ".")
                        .replace(/\./, ".")}
                    </td>

                    </tr>
                ))}
                </tbody>
            </table>

        </div>

        </div>
    );
    }