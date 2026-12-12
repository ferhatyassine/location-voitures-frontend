import http from "./http";

const useUsers = () => {
  // Lire les utilisateurs (avec pagination : ?page=1&limit=10)
  const getAllUsers = async (page = 1, limit = 10) => {
    try {
      const result = await http.get(`/users?page=${page}&limit=${limit}`);
      // l'API renvoie { data: [...] (avec Roles), pagination: {...} }
      return result.data;
    } catch (err) {
      console.log("erreur de lecture des users", err);
      throw err;
    }
  };

  // Lire un utilisateur
  const getUserById = async (id) => {
    try {
      const result = await http.get(`/users/${id}`);
      return result.data.data;
    } catch (err) {
      console.log("erreur de lecture de l'utilisateur", err);
      throw err;
    }
  };

  // Modifier un utilisateur
  const updateUser = async (id, user) => {
    try {
      const result = await http.put(`/users/${id}`, user);
      return result.data.data;
    } catch (err) {
      console.log("erreur de modification de l'utilisateur", err);
      throw err;
    }
  };

  // Supprimer un utilisateur
  const deleteUser = async (id) => {
    try {
      const result = await http.delete(`/users/${id}`);
      return result.data;
    } catch (err) {
      console.log("erreur de suppression de l'utilisateur", err);
      throw err;
    }
  };

  // Envoyer la photo d'un utilisateur (form-data, champ "image")
  const uploadPhotoUser = async (id, fichier) => {
    try {
      const formData = new FormData();
      formData.append("image", fichier);
      const result = await http.put(`/users/${id}/image`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      return result.data;
    } catch (err) {
      console.log("erreur d'envoi de l'image", err);
      throw err;
    }
  };

  // Lire la liste des roles (pour les donner a un utilisateur)
  const getRoles = async () => {
    try {
      const result = await http.get("/roles");
      return result.data.data;
    } catch (err) {
      console.log("erreur de lecture des roles", err);
      throw err;
    }
  };

  // Donner un role a un utilisateur : { libelle_role: "employe" }
  const addRoleUser = async (id, libelle_role) => {
    try {
      const result = await http.post(`/users/${id}/roles`, { libelle_role });
      return result.data;
    } catch (err) {
      console.log("erreur d'ajout du role", err);
      throw err;
    }
  };

  // Retirer un role a un utilisateur
  const removeRoleUser = async (id, roleId) => {
    try {
      const result = await http.delete(`/users/${id}/roles/${roleId}`);
      return result.data;
    } catch (err) {
      console.log("erreur de retrait du role", err);
      throw err;
    }
  };

  return {
    getAllUsers,
    getUserById,
    updateUser,
    deleteUser,
    uploadPhotoUser,
    getRoles,
    addRoleUser,
    removeRoleUser,
  };
};

export default useUsers;
