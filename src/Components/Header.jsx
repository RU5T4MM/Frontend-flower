import React from 'react'
import "./CSS/Header.css"
import { Link } from 'react-router-dom'


const Header = () => {
  return (
    <>
    <div className='nav'>
        <div className='logo'>
            <img src="/Image/download (2).jpg" alt="" />
        </div>
         <div className='link'>
            <ul>
        <li>
            <Link to='/' className='navlink'> Home</Link>
            </li>
        <li>
            <Link to='/Products'className='navlink'> Products</Link>
        </li>
        <li>
            <Link to='/About'className='navlink'> About</Link>
        </li>
        <li>
            <Link to='/Contact'className='navlink'> Contact</Link>
        </li>
        </ul>
         </div>

          <li>
            <button className='btn'>
                <Link to='/login'>Login</Link>
            </button>
        </li>

    </div>
    
    </>
  )
}

export default Header


