import { ref, computed } from "vue";
import { defineStore } from "pinia";
import useAuth from "../services/AuthServices"; 
export const useUserStore = defineStore(  "user",  () => {    
    const token = ref("");    const user = ref(null);     
    const estConnecte = computed(() => !!token.value);    
    const role = computed(() => user.value?.role || "");     
    async function connexion(email, mdp) {      
        const { login } = useAuth();      
        const resultat = await login(email, mdp);      
        token.value = resultat.token;      
        user.value = resultat.user;    
    }     
    function deconnexion() {      
        token.value = "";      
        user.value = null;    
    }     
    return { 
        token, user, estConnecte, role, connexion, deconnexion };  
    },  
    { persist: true } 
// garde le token apres un rechargement (localStorage)
);