import { useState, useEffect } from "react";
import PaymentsTabs from "./components/PaymentsTabs";
import PaymentsTable from "./components/PaymentsTable";
import { fetchPaymentsList } from "../../services/payments";
import "../../css/payments.css";
import "../../css/page-title.css";
import "../../css/merchantList.css";

export default function PaymentsList() {
    const [payments, setPayments] = useState([]);
    const [filtered, setFiltered] = useState([]);
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(true);
    const [selectedTab, setSelectedTab] = useState("ALL");
    const [sortField, setSortField] = useState("paymentAt");
    const [sortOrder, setSortOrder] = useState("desc");
    const [page, setPage] = useState(1);
    const pageSize = 10;
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [statusFilter, setStatusFilter] = useState("ALL");
    const [searchText, setSearchText] = useState("");

    function applyFilters() {
    let list = [...payments];

    if (startDate) {
        list = list.filter(p => p.paymentAt.slice(0, 10) >= startDate);
    }
    if (endDate) {
        list = list.filter(p => p.paymentAt.slice(0, 10) <= endDate);
    }

    if (statusFilter === "SUCCESS") {
        list = list.filter(p => p.status === "SUCCESS");
    } else if (statusFilter === "PENDING") {
        list = list.filter(p => p.status === "PENDING");
    } else if (statusFilter === "FAILED") {
        list = list.filter(
        p => p.status === "FAILED" || p.status === "CANCELLED"
        );
    }

    if (searchText.trim() !== "") {
        const keyword = searchText.toLowerCase();

        list = list.filter(p =>
            p.mchtCode.toLowerCase().includes(keyword) ||
            p.mchtName?.toLowerCase().includes(keyword) ||
            p.payType?.toLowerCase().includes(keyword) ||     
            p.currency?.toLowerCase().includes(keyword) ||  
            String(p.amount).includes(keyword) ||             
            p.status.toLowerCase().includes(keyword)        
        );
    }

    setFiltered(list);
    setPage(1);
    }

    useEffect(() => {
        async function load() {
        try {
            const list = await fetchPaymentsList();
            setPayments(list);
            setFiltered(list);
        } finally {
            setLoading(false);
        }
        }
        load();
    }, []);

    const counts = {
        all: payments.length,
        success: payments.filter(p => p.status === "SUCCESS").length,
        pending: payments.filter(p => p.status === "PENDING").length,
        failed: payments.filter(p => p.status === "FAILED" || p.status === "CANCELLED").length,
    };

    function handleTabChange(tab) {
        setSelectedTab(tab);

        if (tab === "ALL") {
        setFiltered(payments);
        } else if (tab === "SUCCESS") {
        setFiltered(payments.filter(p => p.status === "SUCCESS"));
        } else if (tab === "PENDING") {
        setFiltered(payments.filter(p => p.status === "PENDING"));
        } else if (tab === "FAILED") {
        setFiltered(payments.filter(p => p.status === "FAILED" || p.status === "CANCELLED"));
        }

        setPage(1);
    }

    function onSort(field) {
        const nextOrder = sortOrder === "asc" ? "desc" : "asc";
        setSortField(field);
        setSortOrder(nextOrder);

        const sorted = [...filtered].sort((a, b) => {
        if (field === "paymentAt") {
            return nextOrder === "asc"
            ? new Date(a.paymentAt) - new Date(b.paymentAt)
            : new Date(b.paymentAt) - new Date(a.paymentAt);
        }
        return nextOrder === "asc"
            ? a[field] > b[field] ? 1 : -1
            : a[field] < b[field] ? 1 : -1;
        });

        setFiltered(sorted);
    }

    const start = (page - 1) * pageSize;
    const currentList = filtered.slice(start, start + pageSize);


    if (loading) return <div>로딩중...</div>;

    return (
        <div className="payments-page">
            <h2 className="page-title">거래 내역 리스트</h2>
            <p className="dashboard-subtitle">최근 거래 내역 확인</p>

            <div className="payments-filter-box">
                <div className="filter-row">

                    <input
                    type="date"
                    className="payments-filter__date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    />

                    <span className="payments-filter__dash">~</span>
                    <input
                    type="date"
                    className="payments-filter__date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    />

                <div className="custom-select">
                    <div
                        className="custom-select-trigger"
                        onClick={() => setOpen(prev => !prev)}
                    >
                        {{
                            ALL: "전체",
                            SUCCESS: "결제완료",
                            PENDING: "결제대기",
                            FAILED: "결제취소/실패"
                        }[statusFilter]}
                        <span className="arrow">▾</span>
                    </div>

                    <select value={statusFilter} onChange={() => {}} style={{ display: "none" }} />

                    {open && (
                        <div className="custom-options">

                            <div
                                className={`custom-option ${statusFilter === "ALL" ? "selected" : ""}`}
                                onClick={() => {
                                    setStatusFilter("ALL");
                                    setOpen(false);
                                }}
                            >
                                전체
                            </div>

                            <div
                                className={`custom-option ${statusFilter === "SUCCESS" ? "selected" : ""}`}
                                onClick={() => {
                                    setStatusFilter("SUCCESS");
                                    setOpen(false);
                                }}
                            >
                                결제완료
                            </div>

                            <div
                                className={`custom-option ${statusFilter === "PENDING" ? "selected" : ""}`}
                                onClick={() => {
                                    setStatusFilter("PENDING");
                                    setOpen(false);
                                }}
                            >
                                결제대기
                            </div>

                            <div
                                className={`custom-option ${statusFilter === "FAILED" ? "selected" : ""}`}
                                onClick={() => {
                                    setStatusFilter("FAILED");
                                    setOpen(false);
                                }}
                            >
                                결제취소/실패
                            </div>

                        </div>
                    )}
                </div>

                    <input
                        type="text"
                        className="payments-filter__input"
                        placeholder="코드 또는 이름 검색..."
                        value={searchText}
                        onChange={(e) => {
                            setSearchText(e.target.value);
                            applyFilters();
                        }}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") {
                                setTimeout(() => applyFilters(), 0);
                            }
                        }}
                    />
                    <button
                    className="payments-filter__btn payments-filter__btn--search"
                    onClick={applyFilters}
                    >
                    검색
                    </button>
                </div>
            </div>

            <div className="payments-tabs-box">
                <PaymentsTabs
                counts={counts}
                selected={selectedTab}
                onChange={handleTabChange}
                />
            </div>

            <div className="payments-table-box">
                <PaymentsTable
                list={currentList}
                onSort={onSort}
                sortField={sortField}
                sortOrder={sortOrder}
                />
            </div>

            <div className="pagination">
                <button disabled={page === 1} onClick={() => setPage(page - 1)}>◀</button>
                <span>{page} / {Math.ceil(filtered.length / pageSize)}</span>
                <button disabled={page === Math.ceil(filtered.length / pageSize)} onClick={() => setPage(page + 1)}>▶</button>
            </div>

        </div>
    );
}