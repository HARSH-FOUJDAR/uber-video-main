import React, { useEffect } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

export const UserLogout = () => {
    const navigate = useNavigate()
    
    // Base URL set to localhost:3000
    const BASE_URL = "http://localhost:3000";

    useEffect(() => {
        const token = localStorage.getItem('token')

        axios.get(`${BASE_URL}/users/logout`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }).then((response) => {
            if (response.status === 200) {
                // Token hatao aur login page par bhej do
                localStorage.removeItem('token')
                navigate('/login')
            }
        }).catch((error) => {
            console.error("User logout error:", error)
            // Agar server error bhi de, tab bhi client side se token clear karna best hai
            localStorage.removeItem('token')
            navigate('/login')
        })
    }, [ navigate ])

    return (
        <div className='h-screen flex items-center justify-center bg-white'>
            <div className='text-lg font-medium animate-pulse'>Logging you out...</div>
        </div>
    )
}

export default UserLogout