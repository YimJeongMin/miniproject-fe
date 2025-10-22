export const requestAIRecommendation = async (codes, prompt) => {
  try {
    const token = localStorage.getItem("accessToken");
    const response = await fetch("http://lgcns-miniproject.kro.kr:8088/api/v1/mini/ai/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        userRequest: prompt,
        restareaCodes: codes,
      }),
    });

    if (!response.ok) throw new Error("서버 오류");
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("AI 추천 실패", error);
    return null;
  }
};

