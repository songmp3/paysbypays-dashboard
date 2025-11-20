import api from "./api";

// 가맹점 목록
export async function fetchMerchantsList() {
  const res = await api.get("/merchants/list");
  return res.data.data;
}

// 특정 가맹점 상세
export async function fetchMerchantDetails(mchtCode) {
  const res = await api.get(`/merchants/details/${mchtCode}`);
  return res.data.data;
}