import React from 'react';
import Modal from './Modal';
import Button from '../Button/Button';

const ConfirmationModal = ({ isOpen, onClose, title, message, onConfirm }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div style={{ padding: '20px', textAlign: 'center' }}>
        {title && <h3>{title}</h3>}
        <p>{message}</p>
        <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'center', gap: '10px' }}>
          {/* '예' 버튼: 확인 함수 실행 후 모달 닫기 */}
          <Button onClick={onConfirm}>예</Button>
          {/* '아니오' 버튼: 그냥 모달 닫기 */}
          <Button onClick={onClose} style={{ backgroundColor: '#ccc' }}>아니오</Button>
        </div>
      </div>
    </Modal>
  );
};

export default ConfirmationModal;