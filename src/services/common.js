import api from "./api";

// 결제상태 코드
export async function fetchPaymentStatusCodes() {
  const res = await api.get("/common/payment-status/all");
  return res.data.data;
}

// 결제수단 코드
export async function fetchPaymentTypeCodes() {
  const res = await api.get("/common/payment-type/all");
  return res.data.data;
}

// 가맹점 상태 코드
export async function fetchMerchantStatusCodes() {
  const res = await api.get("/common/mcht-status/all");
  return res.data.data;
}