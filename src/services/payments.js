import api from "./api";

//거래 내역 전체 조회
export async function fetchPaymentsList() {
    const res = await api.get("/payments/list");
    //응답 형태
    return res.data.data;
}