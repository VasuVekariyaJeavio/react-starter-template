import { type InternalAxiosRequestConfig, AxiosError } from 'axios'

export const requestInterceptor = (config: InternalAxiosRequestConfig) => {
  // Add your custom request logic here
  return config
}

export const requestErrorInterceptor = (error: AxiosError) => {
  // Handle request error here
  return Promise.reject(error)
}
