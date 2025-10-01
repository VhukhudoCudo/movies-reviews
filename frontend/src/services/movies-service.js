import axios from "axios";

// Use Render backend
const API_URL = "https://movies-reviews-backend-2imc.onrender.com/api/v1";

class MovieDataService {
  getAll(page = 0) {
    return axios.get(`${API_URL}/movies?page=${page}`);
  }

  get(id) {
    return axios.get(`${API_URL}/movies/id/${id}`);
  }

  find(query, by = "title", page = 0) {
    return axios.get(`${API_URL}/movies?${by}=${query}&page=${page}`);
  }

  createReview(data) {
    return axios.post(`${API_URL}/movies/review`, data);
  }

  updateReview(data) {
    return axios.put(`${API_URL}/movies/review`, data);
  }

  deleteReview(id, userId) {
    return axios.delete(`${API_URL}/movies/review`, {
      data: { review_id: id, user_id: userId }
    });
  }

  getRatings() {
    return axios.get(`${API_URL}/movies/ratings`);
  }
}

// Export instance
export default new MovieDataService();
