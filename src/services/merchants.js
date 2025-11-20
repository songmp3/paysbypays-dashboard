import api from "./api";

export async function fetchMerchantsList() {
  const res = await api.get("/merchants/list");
  return res.data.data;
}

export async function fetchMerchantDetails(mchtCode) {
  const res = await api.get(`/merchants/details/${mchtCode}`);
  return res.data.data;
}