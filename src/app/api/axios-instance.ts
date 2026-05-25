import axios, { type AxiosInstance } from 'axios'
import {
  requestErrorInterceptor,
  requestInterceptor,
} from './interceptors/request-interceptors'
import {
  responseErrorInterceptor,
  responseInterceptor,
} from './interceptors/response-interceptors'
// import from env
const BASE_URL = 'http://localhost:4000/api'

export const apiClient: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
})

apiClient.interceptors.request.use(requestInterceptor, requestErrorInterceptor)

apiClient.interceptors.response.use(
  responseInterceptor,
  responseErrorInterceptor,
)
