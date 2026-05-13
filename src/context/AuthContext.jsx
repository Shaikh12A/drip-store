import { createContext, useContext, useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const navigate = useNavigate() // ✅ ADD THIS

  useEffect(() => {
    const stored = localStorage.getItem("drip-user")
    if (stored) {
      setUser(JSON.parse(stored))
    }
  }, [])

  const signup = (username, password) => {
    const users = JSON.parse(localStorage.getItem("users")) || []

    const exists = users.find(u => u.username === username)
    if (exists) return false

    users.push({ username, password })

    localStorage.setItem("users", JSON.stringify(users))
    localStorage.setItem("drip-user", JSON.stringify({ username }))

    setUser({ username })
    return true
  }

  const login = (username, password) => {
    const users = JSON.parse(localStorage.getItem("users")) || []

    const found = users.find(
      u => u.username === username && u.password === password
    )

    if (!found) return false

    const sessionUser = { username: found.username }

    localStorage.setItem("drip-user", JSON.stringify(sessionUser))
    setUser(sessionUser)

    return true
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("drip-user")
    navigate("/login") // ✅ CHANGE THIS (was: window.location.href = "/login")
  }

  return (
    <AuthContext.Provider value={{ user, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
