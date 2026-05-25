import { renderHook, act } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { useToggle } from '../use-toggle'

describe('useToggle', () => {
  it('should initialise with false by default', () => {
    const { result } = renderHook(() => useToggle())
    expect(result.current.value).toBe(false)
  })

  it('should initialise with provided true value', () => {
    const { result } = renderHook(() => useToggle(true))
    expect(result.current.value).toBe(true)
  })

  it('should toggle from false to true', () => {
    const { result } = renderHook(() => useToggle(false))
    act(() => {
      result.current.toggle()
    })
    expect(result.current.value).toBe(true)
  })

  it('should toggle from true to false', () => {
    const { result } = renderHook(() => useToggle(true))
    act(() => {
      result.current.toggle()
    })
    expect(result.current.value).toBe(false)
  })

  it('should set value to true with setOn', () => {
    const { result } = renderHook(() => useToggle(false))
    act(() => {
      result.current.setOn()
    })
    expect(result.current.value).toBe(true)
  })

  it('should remain true when setOn called again', () => {
    const { result } = renderHook(() => useToggle(true))
    act(() => {
      result.current.setOn()
    })
    expect(result.current.value).toBe(true)
  })

  it('should set value to false with setOff', () => {
    const { result } = renderHook(() => useToggle(true))
    act(() => {
      result.current.setOff()
    })
    expect(result.current.value).toBe(false)
  })

  it('should remain false when setOff called again', () => {
    const { result } = renderHook(() => useToggle(false))
    act(() => {
      result.current.setOff()
    })
    expect(result.current.value).toBe(false)
  })
})
