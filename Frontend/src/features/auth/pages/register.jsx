import { useNavigate, Link } from 'react-router'
import { useAuth } from '../hook/useAuth'
import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
const Register = () => {
  const navigate = useNavigate()
  const { user, loading, handleRegister } = useAuth()
  const [username, setUsername] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const pageRef = useRef()

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".auth-panel", { y: 34, opacity: 0, duration: 0.8, ease: "power3.out" })
      gsap.from(".auth-animate", { y: 18, opacity: 0, duration: 0.55, stagger: 0.08, ease: "power2.out", delay: 0.18 })
    }, pageRef)

    return () => ctx.revert()
  }, [])

  useEffect(() => {
    if (!loading && user) {
      navigate("/", { replace: true })
    }
  }, [loading, user, navigate])
  
  const handleSubmit = async (e) => {
    e.preventDefault()
    setError("")
    const success = await handleRegister(username, email, password)

    if (success) {
      navigate('/')
      return
    }

    setError("Registration failed. Try another username/email or check your details.")
  }
  
  return (
    <div ref={pageRef} className="animated-shell min-h-screen flex items-center justify-center px-4">

      <div className="auth-panel glass-panel w-full max-w-md rounded-2xl p-6 md:p-8">

        <p className="text-center text-xs font-bold uppercase text-lime-300 mb-3">Interview AI</p>
        <h1 className="text-5xl font-bold text-white mb-10 text-center">
          Register
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Username */}
          <div className="auth-animate">
            <label
              htmlFor="username"
              className="block text-white text-xl mb-3"
            >
              Username
            </label>

            <input
              type="text"
              id="username"
              placeholder="Enter username"
              onChange={(e) => { setUsername(e.target.value) }}
              className="lime-focus w-full px-5 py-4 rounded-xl bg-black/70 border border-zinc-700 text-white text-lg outline-none"
            />
          </div>

          {/* Email */}
          <div className="auth-animate">
            <label
              htmlFor="email"
              className="block text-white text-xl mb-3"
            >
              Email
            </label>

            <input
              type="email"
              id="email"
              placeholder="Enter email address"
              onChange={(e) => { setEmail(e.target.value) }}
              className="lime-focus w-full px-5 py-4 rounded-xl bg-black/70 border border-zinc-700 text-white text-lg outline-none"
            />
          </div>

          {/* Password */}
          <div className="auth-animate">
            <label
              htmlFor="password"
              className="block text-white text-xl mb-3"
            >
              Password
            </label>

            <input
              type="password"
              id="password"
              placeholder="Enter password"
              onChange={(e) => { setPassword(e.target.value) }}
              className="lime-focus w-full px-5 py-4 rounded-xl bg-black/70 border border-zinc-700 text-white text-lg outline-none"
            />
          </div>

          {/* Button */}
          {error && (
            <p className="auth-animate rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm font-medium text-red-100">
              {error}
            </p>
          )}
          <div className="auth-animate">
            <button
              type="submit"
              disabled={loading}
              className="block w-full rounded-xl bg-lime-300 px-5 py-4 text-center text-lg font-extrabold text-black shadow-[0_14px_36px_rgba(190,242,100,0.26)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-lime-200 focus:outline-none focus:ring-2 focus:ring-lime-300 focus:ring-offset-2 focus:ring-offset-black"
            >
              {loading ? "Creating account..." : "Register"}
            </button>
          </div>

        </form>
        <div className="auth-animate mt-5 text-center">
          <p className="mb-3 text-sm text-zinc-300">Already have an account?</p>
          <Link
            to="/login"
            className="inline-flex w-full items-center justify-center rounded-xl border border-lime-300/50 bg-white/5 px-5 py-3 text-sm font-bold text-lime-200 transition-all hover:border-lime-300 hover:bg-lime-300 hover:text-black"
          >
            Back to login
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Register
