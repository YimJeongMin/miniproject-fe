import { useEffect, useState } from "react";
import Modal from "./Modal";
import Button from "../Button/Button";
import Input from "../Input/Input";
import StarRating from "../StarRating/StarRating";
import styles from "./ReviewModal.module.css"; 



const ReviewModal = ({ isOpen, onClose, onSubmit, onUpdate, editingReview }) => {
  const [rating, setRating] = useState(0);
  const [content, setContent] = useState("");
  const [hoverRating, setHoverRating] = useState(0);
  
  useEffect(() => {
    if (editingReview) {
      setRating(editingReview.rating);
      setContent(editingReview.comment);
    } else {
      setRating(0);
      setContent("");
    }
  }, [editingReview, isOpen]);

  const handleRatingChange = (newRating) => {
    setRating(newRating);
  };

  const handleSubmit = () => {
    // editingReview가 있으면 onUpdate 호출, 없으면 onSubmit 호출
    if (editingReview) {
      onUpdate({ rating, content });
    } else {
      onSubmit({ rating, content });
    }
    onClose(); // 로직 분리를 위해 모달 닫기 로직을 모달 컴포넌트로 이동
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className={styles['review-modal-container']}>
        <h2>{editingReview ? "리뷰 수정" : "리뷰 작성"}</h2>
        <p>별점</p>
        <StarRating 
          rating={rating}
          hoverRating={hoverRating}
          onMouseEnter={(newRating) => setHoverRating(newRating)} 
          onMouseLeave={() => setHoverRating(0)}
          onClick={handleRatingChange}
        />
        <p>상세 내용</p>
        <Input
          type="textarea"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="자세한 리뷰를 작성해주세요"
          className={styles['review-textarea']}
        />
        <div className={styles['review-modal-buttons']}>
          <Button onClick={handleSubmit}>저장</Button>
          <Button onClick={onClose} style={{ marginLeft: "10px", backgroundColor: "#ccc" }}>
            취소
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default ReviewModal;