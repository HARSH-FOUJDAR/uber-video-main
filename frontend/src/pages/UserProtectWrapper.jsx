import React, { useContext, useEffect, useState } from 'react'
import { UserDataContext } from '../context/UserContext'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const UserProtectWrapper = ({ children }) => {
    const token = localStorage.getItem('token')
    const navigate = useNavigate()
    const { setUser } = useContext(UserDataContext)
    const [ isLoading, setIsLoading ] = useState(true)

    // Base URL set to localhost:3000
    const BASE_URL = "http://localhost:3000";

    useEffect(() => {
        if (!token) {
            navigate('/login')
            return; // Code yahi rokne ke liye
        }

        axios.get(`${BASE_URL}/users/profile`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }).then(response => {
            if (response.status === 200) {
                setUser(response.data)
                setIsLoading(false)
            }
        })
        .catch(err => {
            console.error("Profile fetch error:", err)
            localStorage.removeItem('token')
            navigate('/login')
        })
    }, [ token, navigate, setUser ])

    if (isLoading) {
        return (
            <div className='h-screen flex items-center justify-center text-xl font-semibold'>
                Loading...
            </div>
        )
    }

    return (
        <>
            {children}
        </>
    )
}

export default UserProtectWrapper