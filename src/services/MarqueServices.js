import http from "./http";

const useMarques = () => {
  // Lire les marques, 10 par page (route publique)
  const getAllMarques = async (page = 1, limit = 10) => {
    try {
      const result = await http.get(`/marques?page=${page}&limit=${limit}`);
      // l'API renvoie { data: [...], pagination: { total, page, limit, totalPages } }
      return result.data;
    } catch (err) {
      console.log("erreur de lecture des marques", err);
      throw err;
    }
  };

  // Lire une marque
  const getMarqueById = async (id) => {
    try {
      const result = await http.get(`/marques/${id}`);
      return result.data;
    } catch (err) {
      console.log("erreur de lecture de la marque", err);
      throw err;
    }
  };

  // Ajouter une marque (admin) : { nom, pays }
  const addMarque = async (marque) => {
    try {
      const result = await http.post("/marques", marque);
      return result.data;
    } catch (err) {
      console.log("erreur d'ajout de la marque", err);
      throw err;
    }
  };

  // Modifier une marque (admin) : { nom, pays }
  const updateMarque = async (id, marque) => {
    try {
      const result = await http.put(`/marques/${id}`, marque);
      return result.data;
    } catch (err) {
      console.log("erreur de modification de la marque", err);
      throw err;
    }
  };

  // Supprimer une marque (admin)
  const deleteMarque = async (id) => {
    try {
      const result = await http.delete(`/marques/${id}`);
      return result.data;
    } catch (err) {
      console.log("erreur de suppression de la marque", err);
      throw err;
    }
  };

  // Envoyer le logo d'une marque (admin, champ "image")
  const uploadLogoMarque = async (id, fichier) => {
    try {
      const formData = new FormData();
      formData.append("image", fichier);
      const result = await http.put(`/marques/${id}/image`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      return result.data.data;
    } catch (err) {
      console.log("erreur d'envoi du logo", err);
      throw err;
    }
  };

  return {
    getAllMarques,
    getMarqueById,
    addMarque,
    updateMarque,
    deleteMarque,
    uploadLogoMarque,
  };
};

export default useMarques;