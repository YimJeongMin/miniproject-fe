import axios from './axios';

// 즐겨찾기 추가 API
export const addFavorite = async (userId, restAreaId, description) => {
  const dataToSend = {
    userId,
    restAreaId, 
    description,
  };
  const { data } = await axios.post("favorite/create", dataToSend);
  return data;
};

// 즐겨찾기 목록 조회 API
export const getFavoritesByUserId = async (userId) => {
  const { data } = await axios.get(`favorite/lists/${userId}`);
  return data;
};

// 즐겨찾기 삭제 API
export const deleteFavorite = async (favoriteId) => {
  const { data } = await axios.delete(`favorite/delete/${favoriteId}`);
  return data;
};