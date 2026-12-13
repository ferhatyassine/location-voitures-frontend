import http from "./http";

const useRoles = () => {
  // Lire les rôles (avec pagination : ?page=1&limit=10)
  const getAllRoles = async (page = 1, limit = 10) => {
    try {
      const result = await http.get(`/roles?page=${page}&limit=${limit}`);
      // l'API renvoie { data: [...] } (sans pagination)
      return result.data;
    } catch (err) {
      console.log("erreur de lecture des roles", err);
      throw err;
    }
  };

  // Lire un rôle
  const getRoleById = async (id) => {
    try {
      const result = await http.get(`/roles/${id}`);
      return result.data.data;
    } catch (err) {
      console.log("erreur de lecture de le rôle", err);
      throw err;
    }
  };

  // Ajouter un rôle
  const addRole = async (role) => {
    try {
      const result = await http.post("/roles", role);
      return result.data.data;
    } catch (err) {
      console.log("erreur d'ajout de le rôle", err);
      throw err;
    }
  };

  // Modifier un rôle
  const updateRole = async (id, role) => {
    try {
      const result = await http.put(`/roles/${id}`, role);
      return result.data.data;
    } catch (err) {
      console.log("erreur de modification de le rôle", err);
      throw err;
    }
  };

  // Supprimer un rôle
  const deleteRole = async (id) => {
    try {
      const result = await http.delete(`/roles/${id}`);
      return result.data;
    } catch (err) {
      console.log("erreur de suppression de le rôle", err);
      throw err;
    }
  };

  return {
    getAllRoles,
    getRoleById,
    addRole,
    updateRole,
    deleteRole,
  };
};

export default useRoles;
