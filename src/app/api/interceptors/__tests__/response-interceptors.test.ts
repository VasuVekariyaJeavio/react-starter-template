import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import {
  AxiosError,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from 'axios'
import {
  responseInterceptor,
  responseErrorInterceptor,
} from '../response-interceptors'

describe('responseInterceptor', () => {
  it('should return response.data', () => {
    const response = { data: { id: 1, title: 'Post' } } as AxiosResponse
    expect(responseInterceptor(response)).toEqual({ id: 1, title: 'Post' })
  })
})

describe('responseErrorInterceptor', () => {
  beforeEach(() => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('should log Unauthorized and reject on 401', async () => {
    const error = new AxiosError('Unauthorized')
    error.response = {
      status: 401,
      data: {},
      headers: {},
      config: {} as InternalAxiosRequestConfig,
      statusText: 'Unauthorized',
    }
    await expect(responseErrorInterceptor(error)).rejects.toBe(error)
    expect(console.error).toHaveBeenCalledWith('Unauthorized!')
  })

  it('should reject without logging on 500 error', async () => {
    const error = new AxiosError('Server Error')
    error.response = {
      status: 500,
      data: {},
      headers: {},
      config: {} as InternalAxiosRequestConfig,
      statusText: 'Internal Server Error',
    }
    await expect(responseErrorInterceptor(error)).rejects.toBe(error)
    expect(console.error).not.toHaveBeenCalled()
  })

  it('should reject without logging when no response', async () => {
    const error = new AxiosError('Network Error')
    await expect(responseErrorInterceptor(error)).rejects.toBe(error)
    expect(console.error).not.toHaveBeenCalled()
  })
})
