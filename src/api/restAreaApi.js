import axios from "./axios";

// 모든 휴게소 목록 가져오기
export const getAllRestAreas = async () => {
  const response = await axios.get("/restarea/lists");
  return response.data;
};

// 특정 휴게소 정보 가져오기 
export const getRestAreaById = async (restAreaId) => {
  const response = await axios.get(`/restarea/lists/restarea/${restAreaId}`);
  return response.data;
};
