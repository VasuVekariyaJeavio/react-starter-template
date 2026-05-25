import { type AxiosResponse, AxiosError } from 'axios'

export const responseInterceptor = (response: AxiosResponse) => {
  // Automatically return the data portion of the response
  return response.data
}

export const responseErrorInterceptor = (error: AxiosError) => {
  const status = error.response?.status
  if (status === 401) {
    console.error('Unauthorized!')
  }

  return Promise.reject(error)
}
