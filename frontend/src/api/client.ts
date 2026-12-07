import axios from 'axios'

// Single shared axios instance — all HTTP calls go through this.
// baseURL is the Vite dev proxy (see vite.config.ts), so no CORS issues in dev.
const apiClient = axios.create({
    baseURL: import.meta.env.VITE_API_URL ,
    headers: {
        'Content-Type': 'application/json',
    },
})

// Attach auth token to every request once you have auth
// apiClient.interceptors.request.use((config) => {
//     const token = localStorage.getItem('token')
//     if (token) config.headers.Authorization = `Bearer ${token}`
//     return config
// })

// Normalize errors: throw a single Error with the server message
apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
        const message =
            error.response?.data?.detail ?? error.response?.data?.message ?? error.message
        return Promise.reject(new Error(message))
    }
)

export default apiClient
