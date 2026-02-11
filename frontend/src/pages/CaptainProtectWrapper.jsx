import React, { useContext, useEffect, useState } from 'react'
import { CaptainDataContext } from '../context/CapatainContext'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const CaptainProtectWrapper = ({ children }) => {

    const token = localStorage.getItem('token')
    const navigate = useNavigate()
    const { setCaptain } = useContext(CaptainDataContext)
    const [ isLoading, setIsLoading ] = useState(true)

    // Base URL for Localhost 3000
    const BASE_URL = "http://localhost:3000";

    useEffect(() => {
        // Agar token hi nahi hai toh seedha login par bhej do
        if (!token) {
            navigate('/captain-login')
            return; // Aage ka code execute na ho
        }

        // Profile fetch karke verify kar rahe hain
        axios.get(`${BASE_URL}/captains/profile`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
        .then(response => {
            if (response.status === 200) {
                setCaptain(response.data.captain)
                setIsLoading(false)
            }
        })
        .catch(err => {
            console.log("Authentication failed:", err)
            localStorage.removeItem('token')
            navigate('/captain-login')
        })
    }, [ token, navigate, setCaptain ])

    if (isLoading) {
        return (
            <div className='h-screen flex items-center justify-center font-semibold text-xl'>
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

export default CaptainProtectWrapper