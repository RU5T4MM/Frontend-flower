import React, { useEffect, useState } from 'react'
import './CSS/DashboardLayout.css'
import { NavLink, useNavigate } from 'react-router-dom'
import { MdContactPhone, MdDashboard, MdLockPerson, MdMarkunreadMailbox, MdOutlineProductionQuantityLimits } from 'react-icons/md'
import Swal from 'sweetalert2'



const DashboardLayout = ({children}) => {
    const [open, setOpen] = useState(false)
    const navigate = useNavigate()

  useEffect(() => {
    const token = localStorage.getItem("token")

    if (!token) {
        navigate('/login')
    }

}, [navigate])

    
    const handleLogout = () => {
        Swal.fire({
            title: "Are you sure to logout?",
            text: "After this will you be redirecting to login page?",
            icon: "question",
            showCancelButton: true,
            showCloseButton: true,
            confirmButtonColor: "#3085d6"
        }).then((result) => {
            if (result.isConfirmed) {
                Swal.fire({
                    title: "Logout",
                    text: "You are logged out",
                    icon: "success"
                });
                localStorage.clear()
                navigate('/login')
            }
        })
    }
    return (
        <>
            <div className="conatiner">

                <div className={open ? `sidebar open` : "sidebar"}>
                    <h2>Dashboard</h2>
                    <NavLink className='nav-links'>
                        <MdDashboard />
                        <span>Dashboard</span>
                    </NavLink>
                    <NavLink 
                        to="/products"
                        className={({ isActive }) => isActive ? "nav-links active" : "nav-links"}
                    >
                        <MdOutlineProductionQuantityLimits />
                        <span>Products</span>
                    </NavLink>
                     <NavLink 
                        to="/orders"
                        className={({ isActive }) => isActive ? "nav-links active" : "nav-links"}
                    >
                        <MdMarkunreadMailbox />
                        <span>Order</span>
                    </NavLink>
                     <NavLink 
                        to="/admin-contact"
                        className={({ isActive }) => isActive ? "nav-links active" : "nav-links"}
                    >
                        <MdContactPhone /> 
                        <span>Contact</span>
                    </NavLink>
                     <NavLink 
                        to="/profile"
                        className={({ isActive }) => isActive ? "nav-links active" : "nav-links"}
                    >
                        <MdLockPerson />
                        <span>Profile</span>
                    </NavLink>

                    <button className='logout' onClick={handleLogout}>Logout</button>
                </div>


                <div className="main">
                    <div className="header">
                        <button onClick={() => setOpen(!open)}>☰</button>
                    </div>
                    <div className="content">
                        {children}
                    </div>
                </div>

            </div>
        </>
    )
}

export default DashboardLayout