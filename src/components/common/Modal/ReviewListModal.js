import React from "react";
import Modal from "./Modal";
import Card from "../Card/Card";
import Button from "../Button/Button";
import StarRating from "../StarRating/StarRating";

const listContainerStyles = {
  maxHeight: '400px',
  overflowY: 'auto',
  paddingRight: '10px',
  marginTop: '20px',
};

const cardStyles = {
  padding: '10px',
  marginBottom: '10px',
  display: 'flex',
  flexDirection: 'column',
  gap: '10px',
  width: '85%',
};

const ReviewListModal = ({ isOpen, onClose, reviews, onDeleteReview, onEditReview }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <h2>리뷰 목록</h2>
      <div style={listContainerStyles}>
        {reviews.length > 0 ? (
          reviews.map((review) => (
            <Card key={review.reviewId} style={cardStyles}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <StarRating rating={review.rating} readOnly={true} />
                <div style={{ display: 'flex', gap: '5px' }}>
                  <Button 
                    onClick={() => onEditReview(review)}
                    style={{ backgroundColor: "#007BFF" }}
                  >
                    수정
                  </Button>
                  <Button 
                    onClick={() => onDeleteReview(review.reviewId)} 
                    style={{ backgroundColor: "#ff4d4f" }}
                  >
                    삭제
                  </Button>
                </div>
              </div>
              <p style={{ marginTop: '5px', color: '#333' }}>{review.comment}</p>
            </Card>
          ))
        ) : (
          <p>아직 작성된 리뷰가 없습니다.</p>
        )}
      </div>
      <Button onClick={onClose} style={{ marginTop: "20px" }}>
        닫기
      </Button>
    </Modal>
  );
};

export default ReviewListModal;
