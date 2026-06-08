import { useContext } from "react"
import { AuthContext } from "../auth-context"
import { login, logout, register } from "../services/auth.api"

export const useAuth = () => {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider")
  }

  const { user, setUser, loading, setLoading } = context

  const handleLogin = async (email, password) => {
    try {
      setLoading(true)

      const data = await login(email, password)

      setUser(data.user)
      console.log("LOGIN SUCCESS:", data)
      return true

    } catch (err) {
      console.log("LOGIN FAILED:", err.cause?.response?.data || err.message)
      return false
    } finally {
      setLoading(false)
    }
  }

  const handleRegister = async (username, email, password) => {
    try {
      setLoading(true)

      const data = await register(username, email, password)

      setUser(data.user)
      console.log("REGISTER SUCCESS:", data)
      return true

    } catch (err) {
      console.log("REGISTER FAILED:", err.cause?.response?.data || err.message)
      return false
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = async () => {
    try {
      setLoading(true)

      await logout()

      setUser(null)
      console.log("LOGOUT SUCCESS")
      return true

    } catch (err) {
      console.log("LOGOUT FAILED:", err.cause?.response?.data || err.message)
      return false
    } finally {
      setLoading(false)
    }
  }
  return {
    user,
    loading,
    handleLogin,
    handleRegister,
    handleLogout
  }
}
