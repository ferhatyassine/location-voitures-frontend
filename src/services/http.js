import axios from "axios";
import { useUserStore } from "../stores/userStore"; 
const http = axios.create({
  baseURL: import.meta.env.VITE_APP_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// ajoute "Authorization: Bearer <token>" a chaque requete
http.interceptors.request.use((config) => {  
  const userStore = useUserStore();  
  const token = userStore.token;  
  config.headers.Authorization = token ? "Bearer " + token : "";  
  return config;
});
 export default http;
