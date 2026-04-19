import axios from "axios";
import Toast from "./UI/Toast";

const instance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});


instance.interceptors.response.use(
  (response) => {
    const method = response.config.method;
    if(response.data){
      let data = response.data;
      if(data.status !== undefined && data.status === false){
        Toast("error", data.message);
      }else if(data.status !== undefined && data.status === true && data.message !== undefined && data.message !== ""){
        Toast("success", data.message);
      }
    }

    // If response has .data.data structure
    if (response.data && response.data.data !== undefined && method === "get") {
      return response.data.data;
    }

    // Otherwise return normal data
    
    return response.data;
  },
  (error) => {
    if (error.message === "Network Error" || error.code === "ERR_NETWORK") {
      Toast("error", "Network Error: Please check API endpoint or your internet connection.");
    } 
    return Promise.reject(error);
  }
);

export default instance;