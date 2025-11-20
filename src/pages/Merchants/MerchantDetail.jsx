import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchMerchantDetails } from "../../services/merchants";
import { fetchPaymentsList } from "../../services/payments";
import PieChart from "../../components/charts/PieChart";
import "../../css/merchantDetail.css";
import "../../css/page-title.css";

export default function MerchantDetail() {
  const { mchtCode } = useParams();
  const [detail, setDetail] = useState(null);
  const [payments, setPayments] = useState([]);

  const formatWon = (num) => {
  if (!num) return "-";
  return "₩" + Number(num).toLocaleString();
};
  
  useEffect(() => {
    loadData();
  }, [mchtCode]);

  const loadData = async () => {
    const info = await fetchMerchantDetails(mchtCode);
    setDetail(info);

    const list = await fetchPaymentsList();
    const filtered = list.filter((p) => p.mchtCode === mchtCode);
    setPayments(filtered);
  };

  const formatDate = (d) => {
    if (!d) return "-";
    const date = new Date(d);
    return date.toISOString().slice(0, 16).replace("T", " ");
  };

  const successCount = payments.filter((p) => p.status === "SUCCESS").length;
  const failedCount = payments.filter((p) => p.status === "FAILED").length;
  const cancelledCount = payments.filter((p) => p.status === "CANCELLED").length;

  const mobile = payments.filter((p) => p.payType === "MOBILE").length;
  const device = payments.filter((p) => p.payType === "DEVICE").length;
  const online = payments.filter((p) => p.payType === "ONLINE").length;

  if (!detail) return <div className="loading">로딩 중...</div>;

  return (
    <div className="detail-container">
      <h2 className="detail-title">가맹점 상세 정보</h2>

      <div className="info-card">
        <h3>기본 정보</h3>
        <div className="info-grid">
          <p><strong>가맹점 코드:</strong> {detail.mchtCode}</p>
          <p><strong>가맹점 이름:</strong> {detail.mchtName}</p>
          <p><strong>상태:</strong> {detail.status}</p>
          <p><strong>타입:</strong> {detail.bizType}</p>
          <p><strong>사업자 번호:</strong> {detail.bizNo}</p>
          <p><strong>이메일:</strong> {detail.email}</p>
          <p><strong>연락처:</strong> {detail.phone}</p>
          <p><strong>주소:</strong> {detail.address}</p>
          <p><strong>등록일:</strong> {formatDate(detail.registeredAt)}</p>
          <p><strong>업데이트:</strong> {formatDate(detail.updatedAt)}</p>
        </div>
      </div>

      <div className="summary-flex">
        <div className="summary-card success">SUCCESS: {successCount}</div>
        <div className="summary-card failed">FAILED: {failedCount}</div>
        <div className="summary-card cancel">CANCELLED: {cancelledCount}</div>
      </div>

      <div className="chart-section">
        <h3>결제 수단 비율</h3>
        <PieChart
          labels={["MOBILE", "DEVICE", "ONLINE"]}
          data={[mobile, device, online]}
        />
      </div>

      <div className="table-section">
        <h3>최근 결제 내역</h3>

        <table className="detail-table">
          <thead>
            <tr>
              <th>결제 코드</th>
              <th>금액</th>
              <th>수단</th>
              <th>상태</th>
              <th>결제일</th>
            </tr>
          </thead>

          <tbody>
            {payments.slice(0, 10).map((p) => (
              <tr key={p.paymentCode}>
                <td>{p.paymentCode}</td>
                <td>{formatWon(p.amount)}</td>
                <td>{p.payType}</td>
                <td>{p.status}</td>
                <td>{formatDate(p.paymentAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}