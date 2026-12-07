import http from "./http";

const useLocations = () => {
  // Lire les locations (avec pagination) - reserve a l'admin et a l'employe
  const getAllLocations = async (page = 1, limit = 10) => {
    try {
      const result = await http.get(`/locations?page=${page}&limit=${limit}`);
      // l'API renvoie { data: [...], pagination: { total, page, limit, totalPages } }
      return result.data;
    } catch (err) {
      console.log("erreur de lecture des locations", err);
      throw err;
    }
  };

  // Lire une location (avec le client, la voiture et les deux agences)
  const getLocationById = async (id) => {
    try {
      const result = await http.get(`/locations/${id}`);
      return result.data.data;
    } catch (err) {
      console.log("erreur de lecture de la location", err);
      throw err;
    }
  };

  // Ajouter une location
  const addLocation = async (location) => {
    try {
      const result = await http.post("/locations", location);
      return result.data.data;
    } catch (err) {
      console.log("erreur d'ajout de la location", err);
      throw err;
    }
  };

  // Modifier une location
  const updateLocation = async (id, location) => {
    try {
      const result = await http.put(`/locations/${id}`, location);
      return result.data.data;
    } catch (err) {
      console.log("erreur de modification de la location", err);
      throw err;
    }
  };

  // Supprimer une location
  const deleteLocation = async (id) => {
    try {
      const result = await http.delete(`/locations/${id}`);
      return result.data;
    } catch (err) {
      console.log("erreur de suppression de la location", err);
      throw err;
    }
  };

  return {
    getAllLocations,
    getLocationById,
    addLocation,
    updateLocation,
    deleteLocation,
  };
};

export default useLocations;
