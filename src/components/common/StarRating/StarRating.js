// StarRating.js
import React, { useState } from "react";
import { FaStar } from "react-icons/fa";
import styles from "./StarRating.module.css"; // import 수정

const StarRating = ({
  rating,
  hoverRating,
  onMouseEnter,
  onMouseLeave,
  onClick,
  readOnly = false 
}) => {


  return (
    <div
      className={styles['star-rating-container']}
      style={{ cursor: readOnly ? "default" : "pointer"}}
    >
      {[...Array(5)].map((_, index) => {
        const starValue = index + 1;
        return (
          <label key={index}>
            <input
              type="radio"
              name="rating"
              value={starValue}
              
              style={{ display: "none" }}
            />
            <FaStar
              className={`${styles['star-icon']} ${readOnly ? styles['read-only'] : ""}`}
              size={25}
              // 현재 별의 값(starValue)이 현재 상태(currentRating)보다 작거나 같으면 색을 채움
              color={starValue <= (hoverRating || rating) ? "#ffc107" : "#e4e5e9"}
              onMouseEnter={() => !readOnly && onMouseEnter(starValue)}
              onMouseLeave={() => !readOnly && onMouseLeave()}
              onClick={() => !readOnly && onClick(starValue)} 
            />
          </label>
        );
      })}
    </div>
  );
};
  

export default StarRating;

