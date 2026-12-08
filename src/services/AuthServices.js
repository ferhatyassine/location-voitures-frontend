import http from "./http"; const useAuth = () => {  
// POST /api/auth/login  -> { token, user: { id, nom, prenom, email, role } }  
// 
const login = async (email, mdp) => {    try {      const result = await http.post("/auth/login", { email, mdp });      return result.data;    } catch (err) {      console.log("erreur de connexion", err);      throw err;    }  };   
// POST /api/auth/register  
const register = async (utilisateur) => {    try {      const result = await http.post("/auth/register", utilisateur);      return result.data;    } catch (err) {      console.log("erreur d'inscription", err);      throw err;    }  };   return { login, register };}; export default useAuth;