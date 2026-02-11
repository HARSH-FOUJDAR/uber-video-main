import React, { useEffect, useContext } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { SocketContext } from '../context/SocketContext'
import LiveTracking from '../components/LiveTracking'

const Riding = () => {
    const location = useLocation()
    const { ride } = location.state || {} // Retrieve ride data from navigation state
    const { socket } = useContext(SocketContext)
    const navigate = useNavigate()

    useEffect(() => {
        // Socket listener inside useEffect
        socket.on("ride-ended", () => {
            navigate('/home')
        })

        // Cleanup listener when component unmounts
        return () => {
            socket.off("ride-ended")
        }
    }, [socket, navigate])

    return (
        <div className='h-screen'>
            {/* Home Link */}
            <Link to='/home' className='fixed right-2 top-2 h-10 w-10 bg-white shadow-lg flex items-center justify-center rounded-full z-10'>
                <i className="text-lg font-medium ri-home-5-line"></i>
            </Link>

            {/* Top Half: Live Tracking Map */}
            <div className='h-1/2'>
                <LiveTracking />
            </div>

            {/* Bottom Half: Ride Details */}
            <div className='h-1/2 p-4 bg-white'>
                <div className='flex items-center justify-between'>
                    <img 
                        className='h-12' 
                        src="https://swyft.pl/wp-content/uploads/2023/05/how-many-people-can-a-uberx-take.jpg" 
                        alt="Vehicle" 
                    />
                    <div className='text-right'>
                        <h2 className='text-lg font-medium capitalize'>
                            {ride?.captain?.fullname?.firstname || "Captain"}
                        </h2>
                        <h4 className='text-xl font-semibold -mt-1 -mb-1'>
                            {ride?.captain?.vehicle?.plate || "Vehicle No."}
                        </h4>
                        <p className='text-sm text-gray-600'>Vehicle Details</p>
                    </div>
                </div>

                <div className='flex gap-2 justify-between flex-col items-center'>
                    <div className='w-full mt-5'>
                        {/* Destination Detail */}
                        <div className='flex items-center gap-5 p-3 border-b-2'>
                            <i className="text-lg ri-map-pin-2-fill"></i>
                            <div>
                                <h3 className='text-lg font-medium'>Destination</h3>
                                <p className='text-sm -mt-1 text-gray-600'>{ride?.destination || "Location address"}</p>
                            </div>
                        </div>

                        {/* Fare Detail */}
                        <div className='flex items-center gap-5 p-3'>
                            <i className="ri-currency-line text-lg"></i>
                            <div>
                                <h3 className='text-lg font-medium'>₹{ride?.fare} </h3>
                                <p className='text-sm -mt-1 text-gray-600'>Cash Payment</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Payment Button */}
                <button className='w-full mt-5 bg-green-600 text-white font-semibold p-3 rounded-lg active:scale-95 transition-transform'>
                    Make a Payment
                </button>
            </div>
        </div>
    )
}

export default Riding