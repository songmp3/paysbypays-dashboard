import { useEffect, useState, useMemo } from "react";
import { fetchMerchantsList, fetchMerchantDetails } from "../../services/merchants";
import { useNavigate } from "react-router-dom";
import "../../css/merchantList.css";
import "../../css/page-title.css";

export default function MerchantList() {
  const [merchants, setMerchants] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [page, setPage] = useState(1);
  const perPage = 10;

  const navigate = useNavigate();

  useEffect(() => {
    loadMerchants();
  }, []);

  const loadMerchants = async () => {
    const list = await fetchMerchantsList();

    const merged = await Promise.all(
      list.map(async (m) => {
        const detail = await fetchMerchantDetails(m.mchtCode);
        return {
          ...m,
          registeredAt: detail.registeredAt,
          updatedAt: detail.updatedAt,
          bizType: detail.bizType,
        };
      })
    );

    setMerchants(merged);
  };

  const formatDate = (d) => {
    if (!d) return "-";
    const date = new Date(d);
    return date.toISOString().slice(0, 16).replace("T", " ");
  };

  const filtered = useMemo(() => {
    return merchants.filter((m) => {
      if (statusFilter !== "ALL" && m.status !== statusFilter) return false;

      return (
        m.mchtName.toLowerCase().includes(search.toLowerCase()) ||
        m.mchtCode.toLowerCase().includes(search.toLowerCase())
      );
    });
  }, [merchants, search, statusFilter]);

  const totalPages = Math.ceil(filtered.length / perPage);
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  const handlePageChange = (p) => {
    if (p >= 1 && p <= totalPages) setPage(p);
  };

    const activeCount = merchants.filter((m) => m.status === "ACTIVE").length;
    const inactiveCount = merchants.filter((m) => m.status === "INACTIVE").length;
    const readyCount = merchants.filter((m) => m.status === "READY").length;
    const closedCount = merchants.filter((m) => m.status === "CLOSED").length;


    const [open, setOpen] = useState(false);

    const options = ["ALL", "ACTIVE", "READY", "INACTIVE", "CLOSED"];


  return (
    <div className="merchant-container">
      <h2 className="page-title">가맹점 목록</h2>

    <div style={{ display: "flex", gap: "12px", marginBottom: "20px" }}>
        <div className="summary-card card-total">총 가맹점: {merchants.length}</div>
        <div className="summary-card card-active">ACTIVE: {activeCount}</div>
        <div className="summary-card card-inactive">INACTIVE: {inactiveCount}</div>
        <div className="summary-card card-ready">READY: {readyCount}</div>
        <div className="summary-card card-closed">CLOSED: {closedCount}</div>
    </div>

      <div className="filter-section">
        <input
          className="search-input"
          type="text"
          placeholder="코드 또는 이름 검색..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

            <div className="custom-select">
                <div
                    className="custom-select-trigger"
                    onClick={() => setOpen(!open)}
                >
                    {statusFilter === "ALL" ? "전체 상태" : statusFilter}
                    <span className="arrow">▾</span>
                </div>

                {open && (
                    <div className="custom-options">
                    {options.map((opt) => (
                        <div
                        key={opt}
                        className={`custom-option ${
                            statusFilter === opt ? "selected" : ""
                        }`}
                        onClick={() => {
                            setStatusFilter(opt);
                            setOpen(false);
                        }}
                        >
                        {opt === "ALL" ? "전체 상태" : opt}
                        </div>
                    ))}
                    </div>
                )}
            </div>
        </div>

      <table className="merchant-table">
        <thead>
          <tr>
            <th>코드</th>
            <th>이름</th>
            <th>상태</th>
            <th>타입</th>
            <th>등록일</th>
            <th>업데이트</th>
          </tr>
        </thead>
        <tbody>
          {paginated.map((m) => (
            <tr
              key={m.mchtCode}
              onClick={() => navigate(`/merchants/${m.mchtCode}`)}
              className="table-row"
            >
              <td>{m.mchtCode}</td>
              <td>{m.mchtName}</td>
              <td>
                <span className={`status-badge ${m.status.toLowerCase()}`}>
                  {m.status}
                </span>
              </td>
              <td>{m.bizType}</td>
              <td>{formatDate(m.registeredAt)}</td>
              <td>{formatDate(m.updatedAt)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="pagination">
        <button onClick={() => handlePageChange(page - 1)}>이전</button>
        <span>{page} / {totalPages}</span>
        <button onClick={() => handlePageChange(page + 1)}>다음</button>
      </div>
    </div>
  );
}