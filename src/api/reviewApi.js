import axios from "./axios";


//특정 휴게소의 모든 리뷰를 가져오는 API
export const getReviewsByRestArea = async (restAreaId) => {
  const { data } = await axios.get(`review/lists/${restAreaId}`);
  return data;
};

// 새로운 리뷰를 생성하는 API
export const createReview = async (reviewData) => {
  // API 명세에 따라 rating을 문자열로 변환합니다.
  const dataToSend = {
    ...reviewData,
    rating: String(reviewData.rating),
  };
  const { data } = await axios.post("review/create", dataToSend);
  return data;
};

// 특정 리뷰를 삭제하는 API
export const deleteReview = async (reviewId) => {
  const { data } = await axios.delete(`review/delete/${reviewId}`);
  return data; // 성공 메시지나 데이터를 반환할 경우를 대비합니다.
};

// 특정 리뷰를 수정하는 API (추가)
export const updateReview = async (reviewId, reviewData) => {
  // API 명세에 따라 rating을 문자열로 변환합니다.
  const dataToSend = {
    ...reviewData,
    rating: String(reviewData.rating),
  };
  const { data } = await axios.post(`review/update/${reviewId}`, dataToSend);
  return data;
};


// (참고) 특정 유저가 작성한 모든 리뷰를 가져오는 API
export const getReviewsByUserId = async (userId) => {
  const { data } = await axios.get(`review/lists/user/${userId}`);
  return data;
};