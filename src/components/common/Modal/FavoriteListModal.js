import React from "react";
import Modal from "./Modal";
import Card from "../Card/Card";
import Button from "../Button/Button";

//스크롤 컨테이너 스타일
const listContainerStyles = {
  maxHeight: '400px',
  overflowY: 'auto', 
  paddingRight: '10px',
  matchMediaarginTop: '20px',   
};

// --- [추가] 카드 크기를 줄이기 위한 스타일 ---
const cardStyles = {
  padding: '10px',    
  marginBottom: '10px', 
  display: 'flex',
  justifyContent: 'space-between', 
  alignItems: 'center',        
  width:'90%'
};


const FavoriteListModal = ({ isOpen, onClose, favoriteList, onDeleteFavorite, onSelectFavorite }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <h3>내 즐겨찾기 목록</h3>
      <div style={listContainerStyles}>
        {favoriteList.length > 0 ? (
          favoriteList.map((favorite) => (
            <Card key={favorite.favoriteId} style={cardStyles}>
              {/* [수정] 텍스트 부분을 div로 묶어 정렬을 돕습니다. */}
              <div>
                <h4 style={{ margin: 0, fontSize: '1.1em' }}>{favorite.restAreaName}</h4>
                <p style={{ margin: '4px 0 0', color: '#555' }}>{favorite.routeName}</p>
              </div>

              {/* 버튼 부분은 기존 구조를 유지하되, 정렬은 cardStyles의 flex가 처리합니다. */}
              <div style={{ display: 'flex', gap: '10px' }}>
                <Button onClick={() => onSelectFavorite(favorite.restAreaId)}>
                  상세보기
                </Button>
                <Button onClick={() => onDeleteFavorite(favorite.favoriteId)} style={{ backgroundColor: '#dc3545' }}>
                  삭제
                </Button>
              </div>
            </Card>
          ))
        ) : (
          <p>즐겨찾기한 휴게소가 없습니다.</p>
        )}
      </div>
        <Button onClick={onClose} style={{ marginTop: "20px" }}>
          닫기
        </Button>
     
    </Modal>
  );
};

export default FavoriteListModal;