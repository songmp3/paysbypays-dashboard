export default function PaymentsTabs({ counts, selected, onChange }) {
  return (
    <div className="payments-tabs">
      <button
        className={`payments-tabs__btn tab-all ${selected === "ALL" ? "active" : ""}`}
        onClick={() => onChange("ALL")}
      >
        전체 {counts.all}
      </button>

      <button
        className={`payments-tabs__btn tab-success ${selected === "SUCCESS" ? "active" : ""}`}
        onClick={() => onChange("SUCCESS")}
      >
        결제완료 {counts.success}
      </button>

      <button
        className={`payments-tabs__btn tab-pending ${selected === "PENDING" ? "active" : ""}`}
        onClick={() => onChange("PENDING")}
      >
        결제대기 {counts.pending}
      </button>

      <button
        className={`payments-tabs__btn tab-failed ${selected === "FAILED" ? "active" : ""}`}
        onClick={() => onChange("FAILED")}
      >
        결제취소 {counts.failed}
      </button>
    </div>
  );
}