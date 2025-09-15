import { createContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export const AuthContext = createContext()

export const AuthProvider = ({ children }) => {

    const [token, setToken] = useState(() => localStorage.getItem('mock_jwt') || null)
    const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('user')) || null)
    const navigate = useNavigate()

    useEffect(() => {
        if(token){
            localStorage.setItem('mock_jwt', token)
            localStorage.setItem('user', JSON.stringify(user))
        }
        else{
            localStorage.removeItem('mock_jwt')
            localStorage.removeItem('user')
        }
    }, [token, user])

    const login = (username, password) => {
        if(password === 'test123'){
            const fakeToken = 'jwt-mock' + btoa(username)
            setToken(fakeToken)
            setUser({ username })
            navigate('/dashboard')
            return {ok: true}
        }
        return {ok: false, message: 'Invalid Credentials'}
    }

    const logout = () => {
        setToken(null)
        setUser(null)
        navigate('/login')
    }

    return (
        <AuthContext.Provider value={{token, user, login, logout }}>
            {children}
        </AuthContext.Provider>
    )
}