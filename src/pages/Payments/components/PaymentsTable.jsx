import StatusBadge from "./StatusBadge";
import { formatDate } from "../../../utils/data";
import "../../../css/payments.css";

export default function PaymentsTable({ list, onSort, sortField, sortOrder }) {

    const arrow = (field) => {
        if (field !== sortField) return "";
        return sortOrder === "asc" ? "▲" : "▼";
    };

    const formatKRW = (value) => {
        return Number(value).toLocaleString("ko-KR") + "원";
    };

  return (
    <table className="payments-table">
      <thead>
        <tr>
          <th onClick={() => onSort("status")}>결제 상태 {arrow("status")}</th>
          <th onClick={() => onSort("mchtCode")}>가맹점 코드 {arrow("mchtCode")}</th>
          <th onClick={() => onSort("payType")}>결제 수단 {arrow("payType")}</th>
          <th onClick={() => onSort("amount")}>금액 {arrow("amount")}</th>
          <th>통화</th>
          <th onClick={() => onSort("paymentAt")}>결제 일시 {arrow("paymentAt")}</th>
        </tr>
      </thead>

    <tbody>
    {list.map((p) => (
        <tr key={p.paymentCode}>

        <td>
            <span
                className={
                p.status === "SUCCESS"
                    ? "status-pill status-success"
                    : p.status === "PENDING"
                    ? "status-pill status-pending"
                    : p.status === "CANCELLED"
                    ? "status-pill status-cancelled"
                    : "status-pill status-failed"
                }
            >
            {p.status}
            </span>
        </td>

        <td>{p.mchtCode}</td>

        <td>{p.payType}</td>

        <td>{formatKRW(p.amount)}</td>

        <td>{p.currency}</td>
        
        <td>{formatDate(p.paymentAt)}</td>
        </tr>
    ))}
    </tbody>
    </table>
  );
}