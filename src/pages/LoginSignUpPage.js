  import React, { useState } from "react";
  import Input from "../components/common/Input/Input";
  import Button from "../components/common/Button/Button";
  import styles from "./LoginSignUpPage.module.css";
  import { useNavigate } from "react-router-dom";
  import { toast } from 'react-toastify';
  
  const LoginSignUpPage = ({ setIsLoggedIn }) => {
    const [showSignUp, setShowSignUp] = useState(false);
    const navigate = useNavigate();

    // 1. 로그인 폼을 위한 state
    const [loginEmail, setLoginEmail] = useState("");
    const [loginPassword, setLoginPassword] = useState("");

    // 2. 회원가입 폼을 위한 state
    const [signUpNickname, setSignUpNickname] = useState("");
    const [signUpEmail, setSignUpEmail] = useState("");
    const [signUpPassword, setSignUpPassword] = useState("");

    // --- 로그인 핸들러 ---
    const handleLogin = async (e) => {
      e.preventDefault();

      try {
        const res = await fetch("http://lgcns-miniproject.kro.kr:8088/api/v1/mini/user/login", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            userEmail: loginEmail, // state에서 값 가져오기
            password: loginPassword, // state에서 값 가져오기
          }),
        });

        if (res.ok) {
          const data = await res.json();
          // 3. 서버가 어떤 데이터를 보내주는지 확인하는 가장 중요한 부분!
          //console.log("서버 응답:", data);

          // 서버 응답에서 토큰과 사용자 정보 추출
          const { accessToken, refreshToken, user } = data;
          
          if (accessToken && user && user.userEmail && user.userNickname) {
            // localStorage에 모든 정보 저장
            localStorage.setItem("accessToken", accessToken);
            localStorage.setItem("refreshToken", refreshToken);
            localStorage.setItem("userId", user.userId);
            localStorage.setItem("userEmail", user.userEmail);
            localStorage.setItem("userNickname", user.userNickname);

            toast("로그인 성공!");
            setIsLoggedIn(true);
            navigate("/"); // 메인 페이지로 이동
          } else {
            // 서버 응답 구조가 예상과 다를 경우
            console.error("서버 응답에 필요한 정보가 부족합니다:", data);
            toast("로그인에 성공했지만, 사용자 정보를 가져오는 데 실패했습니다.");
          }
        } else {
          const errText = await res.text();
          toast("로그인 실패: " + errText);
        }
      } catch (error) {
        console.error("로그인 중 에러 발생:", error);
      }
    };

    // --- 회원가입 핸들러 ---
    const handleSignUp = async (e) => {
      e.preventDefault();

      try {
        const res = await fetch("http://lgcns-miniproject.kro.kr:8088/api/v1/mini/user/create", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userNickname: signUpNickname, // state에서 값 가져오기
            userEmail: signUpEmail,       // state에서 값 가져오기
            password: signUpPassword,     // state에서 값 가져오기
          }),
        });

        if (res.ok) {
          toast("회원가입 성공! 로그인해주세요.");
          setShowSignUp(false); // 로그인 폼으로 전환
        } else {
          const errText = await res.text();
          toast("회원가입 실패: " + errText);
        }
      } catch (err) {
        console.error("회원가입 에러", err);
      }
    };

    return (
      <div className={styles.container}>
        <h1 className={styles.logo}>R e s t m a p</h1>

        {/* 로그인 카드 */}
        <div className={`${styles.card} ${!showSignUp ? styles.active : styles.hiddenLeft}`}>
          <h2 className={styles.title}>LOG IN</h2>
          <form onSubmit={handleLogin}>
            <Input type="email" placeholder="Email address" required value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} />
            <Input type="password" placeholder="Password" required value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)} />
            <div className={styles.actions}>
              <a href="/forgot" className={styles.forgot}>Forgot Password</a>
              <Button type="submit">로그인</Button>
            </div>
          </form>
        </div>

        {/* 회원가입 카드 */}
        <div className={`${styles.card} ${showSignUp ? styles.active : styles.hiddenRight}`}>
          <h2 className={styles.title}>SIGN UP</h2>
          <form onSubmit={handleSignUp}>
            <Input type="text" placeholder="Username" required value={signUpNickname} onChange={(e) => setSignUpNickname(e.target.value)} />
            <Input type="email" placeholder="Email address" required value={signUpEmail} onChange={(e) => setSignUpEmail(e.target.value)} />
            <Input type="password" placeholder="Password" required value={signUpPassword} onChange={(e) => setSignUpPassword(e.target.value)} />
            <div className={styles.actions}>
              <Button type="submit">회원가입</Button>
            </div>
          </form>
        </div>

        {/* 로그인/회원가입 전환 */}
        <div className={styles.switcher}>
          {!showSignUp ? (
            <div>
              <h3>계정이 없으신가요?</h3>
              <Button onClick={() => setShowSignUp(true)}>Sign Up</Button>
            </div>
          ) : (
            <div>
              <h3>계정이 있으신가요?</h3>
              <Button onClick={() => setShowSignUp(false)}>Log In</Button>
            </div>
          )}
        </div>
      </div>
    );
  };

  export default LoginSignUpPage;
