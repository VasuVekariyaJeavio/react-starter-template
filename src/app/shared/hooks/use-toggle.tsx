import { useCallback, useState } from 'react'

export function useToggle(initialValue: boolean = false) {
  const [value, setValue] = useState(initialValue)

  const toggle = useCallback(() => {
    setValue((v) => !v)
  }, [])

  const setOn = useCallback(() => {
    setValue(true)
  }, [])

  const setOff = useCallback(() => {
    setValue(false)
  }, [])

  return {
    value,
    toggle,
    setOn,
    setOff,
  }
}
