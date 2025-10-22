import React, { useState, useEffect } from "react";
import Modal from "./Modal";
import Input from "../Input/Input";
import Button from "../Button/Button";
import axios from "axios";
import { toast } from 'react-toastify';

const UserInfoModal = ({ onClose, onOpenFavorites}) => {
  const [email, setEmail] = useState("");
  const [nickname, setNickname] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [newNickname, setNewNickname] = useState("");
  const [newPassword, setNewPassword] = useState("");

  useEffect(() => {
    const storedEmail = localStorage.getItem("userEmail") || "";
    const storedNickname = localStorage.getItem("userNickname") || "";
    setEmail(storedEmail);
    setNickname(storedNickname);
  }, []);

  const handleEditToggle = () => {
    setNewNickname(nickname);
    setNewPassword("");
    setIsEditing(true);
  };

  const handleSubmit = async () => {
    if (!newNickname.trim() && !newPassword.trim()) {
      toast("수정할 닉네임이나 비밀번호를 입력해주세요.");
      return;
    }

    const token = localStorage.getItem("accessToken");
    if (!token) {
      toast("인증 정보가 만료되었습니다. 다시 로그인해주세요.");
      return;
    }

    const payload = {
      userEmail: email,
      userNickname: newNickname,
    };
    if (newPassword) {
      payload.password = newPassword;
    }

    try {
      await axios.put("http://lgcns-miniproject.kro.kr:8088/api/v1/mini/user/update", payload, {
        headers: {
          'Content-Type': 'application/json', // 전송하는 데이터 형식을 명시
          'Authorization': `Bearer ${token}`
        }
      });
      
      toast("정보가 성공적으로 수정되었습니다!");
      setNickname(newNickname);
      localStorage.setItem("userNickname", newNickname);
      setIsEditing(false);
    } catch (error) {
      console.error("정보 수정 실패:", error);
      toast("정보 수정 중 오류가 발생했습니다.");
    }
  };

  return (
    <Modal isOpen={true} onClose={onClose}>
      <h2>내 정보</h2>

      <div style={{ marginBottom: '20px', borderTop: '1px solid #eee', paddingTop: '20px' }}>
        <Button onClick={onOpenFavorites} style={{ width: '100%' }}>
          나의 즐겨찾기
        </Button>
      </div>

      <label>이메일</label>
      <Input value={email} disabled />
      <label>닉네임</label>
      {isEditing ? (
        <Input value={newNickname} onChange={(e) => setNewNickname(e.target.value)} />
      ) : (
        <p>{nickname}</p>
      )}
      <label>비밀번호</label>
      {isEditing ? (
        <Input
          type="password"
          placeholder="새 비밀번호 입력 (변경 시에만)"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
        />
      ) : (
        <p>********</p>
      )}
      <div style={{ marginTop: "20px", display: "flex", gap: "1rem", justifyContent: "flex-end" }}>
        {isEditing ? (
          <>
            <Button onClick={handleSubmit}>확인</Button>
            <Button onClick={() => setIsEditing(false)}>취소</Button>
          </>
        ) : (
          <>
            <Button onClick={handleEditToggle}>수정</Button>
            <Button onClick={onClose}>닫기</Button>
          </>
        )}
      </div>
    </Modal>
  );
};

export default UserInfoModal;