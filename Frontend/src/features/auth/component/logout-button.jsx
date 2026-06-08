import { useNavigate } from "react-router"
import { useAuth } from "../hook/useAuth"

const LogoutButton = ({ className = "" }) => {
    const { handleLogout } = useAuth()
    const navigate = useNavigate()

    const onLogout = async () => {
        await handleLogout()
        navigate("/login", { replace: true })
    }

    return (
        <button
            type="button"
            onClick={onLogout}
            className={`inline-flex items-center justify-center rounded-xl border border-lime-300/25 bg-black/70 px-4 py-2 text-xs font-bold uppercase tracking-wide text-lime-200 transition-all hover:border-lime-300 hover:bg-lime-300 hover:text-black ${className}`}
        >
            Logout
        </button>
    )
}

export default LogoutButton
