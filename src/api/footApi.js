import axios from 'axios';

const api = axios.create({
    baseURL: 'http://lgcns-miniproject.kro.kr:8088'
});

// Food API 호출 함수를 정의하고 export
const getFoodData = async ()  => {
    try {
        const response = await api.get('/api/v1/mini/food/lists');
        return response.data; 
    } catch (error) {
        console.error("[debug] >>> Food API GET request error:", error); 
    }
};

export default getFoodData;