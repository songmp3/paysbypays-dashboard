import api from "./api";

export async function fetchPaymentsList() {
    const res = await api.get("/payments/list");
    return res.data.data;
}