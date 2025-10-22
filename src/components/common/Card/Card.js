import React from "react";
import styles from "./Card.module.css";

const Card = ({ children, style, className = '' }) => {
  return (
    <div className={`${styles.card} ${className}`} style={style}>
      {children}
    </div>
  );
};

export default Card;
