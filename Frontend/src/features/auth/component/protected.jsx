import { useAuth } from "../hook/useAuth";
import { useEffect } from 'react'
import { useNavigate } from "react-router-dom";

const Protected = ({children}) => {
    const {loading, user} = useAuth()
    const navigate = useNavigate()

    useEffect(() => {
        if (!loading && !user) {
            navigate("/login")
        }
    }, [user, loading, navigate])

    if(loading) {
        return <h1 className="text-white text-center mt-20">Loading....</h1>
    }
    if(!user) {
        return null
    }
  return children
}

export default Protected
