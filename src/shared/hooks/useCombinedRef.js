import { useCallback } from 'react'

const useCombinedRefs = (...refs) => {
  return useCallback((node) => {
    refs.forEach((ref) => {
      if (!ref) return // Исправлено: прерываем выполнение, если ref пустой

      if (typeof ref === 'function') {
        ref(node)
      } else {
        ref.current = node
      }
    })
  }, refs) // Хук пересоздается только при изменении массива refs
}

export default useCombinedRefs