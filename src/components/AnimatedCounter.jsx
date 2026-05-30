import { useEffect, useState } from "react"

function AnimatedCounter({ target, duration = 1500 }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let start = 0
    const increment = target / (duration / 16)

    const timer = setInterval(() => {
      start += increment

      if (start >= target) {
        clearInterval(timer)
        setCount(target)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)

    return () => clearInterval(timer)
  }, [target, duration])

  return <span>{count}+</span>
}

export default AnimatedCounter