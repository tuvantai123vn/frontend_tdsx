import axios from 'axios'
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE
})
// TODO: attach Authorization header with JWT when login implemented
export default api
