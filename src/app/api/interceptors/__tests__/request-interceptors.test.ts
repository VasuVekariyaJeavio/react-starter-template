import { describe, it, expect } from 'vitest'
import { AxiosError, type InternalAxiosRequestConfig } from 'axios'
import {
  requestInterceptor,
  requestErrorInterceptor,
} from '../request-interceptors'

describe('requestInterceptor', () => {
  it('should return the config unchanged', () => {
    const config = { headers: {} } as InternalAxiosRequestConfig
    expect(requestInterceptor(config)).toBe(config)
  })
})

describe('requestErrorInterceptor', () => {
  it('should reject with the given error', async () => {
    const error = new AxiosError('Network error')
    await expect(requestErrorInterceptor(error)).rejects.toBe(error)
  })
})
