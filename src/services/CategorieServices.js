import http from "./http";

const useCategories = () => {
  // Lire les catégories, 10 par page
  const getAllCategories = async (page = 1, limit = 10) => {
    try {
      const result = await http.get(`/categories?page=${page}&limit=${limit}`);
      // l'API renvoie { data: [...], pagination: { total, page, limit, totalPages } }
      return result.data;
    } catch (err) {
      console.log("erreur de lecture des catégories", err);
      throw err;
    }
  };

  // Lire une catégorie
  const getCategorieById = async (id) => {
    try {
      const result = await http.get(`/categories/${id}`);
      return result.data;
    } catch (err) {
      console.log("erreur de lecture de la catégorie", err);
      throw err;
    }
  };

  // Ajouter une catégorie (admin)
  const addCategorie = async (categorie) => {
    try {
      const result = await http.post("/categories", categorie);
      return result.data;
    } catch (err) {
      console.log("erreur d'ajout de la catégorie", err);
      throw err;
    }
  };

  // Modifier une catégorie (admin)
  const updateCategorie = async (id, categorie) => {
    try {
      const result = await http.put(`/categories/${id}`, categorie);
      return result.data;
    } catch (err) {
      console.log("erreur de modification de la catégorie", err);
      throw err;
    }
  };

  // Supprimer une catégorie (admin)
  const deleteCategorie = async (id) => {
    try {
      const result = await http.delete(`/categories/${id}`);
      return result.data;
    } catch (err) {
      console.log("erreur de suppression de la catégorie", err);
      throw err;
    }
  };

  // Envoyer l'image d'une catégorie (admin, champ "image")
  const uploadImageCategorie = async (id, fichier) => {
    try {
      const formData = new FormData();
      formData.append("image", fichier);
      const result = await http.put(`/categories/${id}/image`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      return result.data.data;
    } catch (err) {
      console.log("erreur d'envoi de l'image", err);
      throw err;
    }
  };

  return {
    getAllCategories,
    getCategorieById,
    addCategorie,
    updateCategorie,
    deleteCategorie,
    uploadImageCategorie,
  };
};

export default useCategories;