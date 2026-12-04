import { RefObject, RefCallback } from "react"

type Ref<T> = RefObject<T> | RefCallback<T> | null

export function mergeRefs<T>(...refs: Ref<T>[]): RefCallback<T> {
  return (value) => {
    refs.forEach((ref) => {
      if (typeof ref === "function") {
        ref(value)
      } else if (ref != null) {
        ;(ref as RefObject<T | null>).current = value
      }
    })
  }
}

export function useMergeRefs<T>(...refs: Ref<T>[]) {
  return mergeRefs(...refs)
}
