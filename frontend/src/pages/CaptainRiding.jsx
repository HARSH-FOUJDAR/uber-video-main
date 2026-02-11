import React, { useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import FinishRide from '../components/FinishRide'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import LiveTracking from '../components/LiveTracking'

const CaptainRiding = () => {

    const [ finishRidePanel, setFinishRidePanel ] = useState(false)
    const finishRidePanelRef = useRef(null)
    const location = useLocation()
    
    // Ride data getting passed from navigation state
    const rideData = location.state?.ride

    useGSAP(function () {
        if (finishRidePanel) {
            gsap.to(finishRidePanelRef.current, {
                transform: 'translateY(0)'
            })
        } else {
            gsap.to(finishRidePanelRef.current, {
                transform: 'translateY(100%)'
            })
        }
    }, [ finishRidePanel ])

    return (
        <div className='h-screen relative flex flex-col justify-end overflow-hidden'>

            {/* Logo and Home Link */}
            <div className='fixed p-6 top-0 flex items-center justify-between w-screen z-10'>
                <img className='w-16' src="https://upload.wikimedia.org/wikipedia/commons/c/cc/Uber_logo_2018.png" alt="Uber Logo" />
                <Link to='/captain-home' className='h-10 w-10 bg-white shadow-md flex items-center justify-center rounded-full'>
                    <i className="text-lg font-medium ri-home-5-line"></i>
                </Link>
            </div>

            {/* Live Tracking Map Background */}
            <div className='h-screen fixed w-screen top-0 z-[-1]'>
                <LiveTracking />
            </div>

            {/* Bottom Status Panel */}
            <div className='h-1/5 p-6 flex items-center justify-between relative bg-yellow-400 pt-10 shadow-lg'
                onClick={() => {
                    setFinishRidePanel(true)
                }}
            >
                <h5 className='p-1 text-center w-[90%] absolute top-0 left-1/2 -translate-x-1/2'>
                    <i className="text-3xl text-gray-800 ri-arrow-up-wide-line"></i>
                </h5>
                <h4 className='text-xl font-semibold'>{'4 KM away'}</h4>
                <button className='bg-black text-white font-semibold p-3 px-10 rounded-lg active:scale-95 transition-transform'>
                    Complete Ride
                </button>
            </div>

            {/* Finish Ride Sliding Panel */}
            <div ref={finishRidePanelRef} className='fixed w-full z-[500] bottom-0 translate-y-full bg-white px-3 py-10 pt-12 rounded-t-3xl shadow-2xl'>
                <FinishRide
                    ride={rideData}
                    setFinishRidePanel={setFinishRidePanel} 
                />
            </div>

        </div>
    )
}

export default CaptainRiding