import axios from "axios";

const SERVER = {
  CORE_API: "http://localhost:8080",
  APP_URL: "http://localhost:5173",
  // 운영서버
  // CORE_API : 'http://api.soonhlab.com'
  // APP_URL  : "http://soonhlab.com",
};

const api = axios.create({
  baseURL: SERVER.CORE_API,
  timeout: 10000,
});

export async function get(url, params = {}) {
  try {
    const response = await api.get(url, { params });

    console.log(`## response.data : ${JSON.stringify(response)}`);
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
}

export async function post(url, data = {}) {
  const response = await api.post(url, data);

  if (!response.ok) {
    throw new Error("API 요청 실패");
  }

  return response.data;
}

export default api;
