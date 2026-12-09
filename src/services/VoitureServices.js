import http from "./http";

const useVoitures = () => {
  // Lire les voitures, 6 par page
  const getAllVoitures = async (page = 1, limit = 6) => {
    try {
      const result = await http.get(`/voitures?page=${page}&limit=${limit}`);
      return result.data;
    } catch (err) {
      console.log("erreur de lecture des voitures", err);
      throw err;
    }
  };

  return { getAllVoitures };
};

export default useVoitures;