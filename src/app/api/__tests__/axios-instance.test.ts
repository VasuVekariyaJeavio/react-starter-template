import { describe, it, expect } from 'vitest'
import { apiClient } from '../axios-instance'

interface InterceptorManager {
  handlers: unknown[]
}

describe('apiClient', () => {
  it('should have the correct baseURL', () => {
    expect(apiClient.defaults.baseURL).toBe('http://localhost:4000/api')
  })

  it('should have Content-Type set to application/json', () => {
    expect(apiClient.defaults.headers['Content-Type']).toBe('application/json')
  })

  it('should have request interceptors attached', () => {
    expect(
      (apiClient.interceptors.request as unknown as InterceptorManager).handlers
        .length,
    ).toBeGreaterThan(0)
  })

  it('should have response interceptors attached', () => {
    expect(
      (apiClient.interceptors.response as unknown as InterceptorManager)
        .handlers.length,
    ).toBeGreaterThan(0)
  })
})
