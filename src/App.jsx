import React from 'react'
import {BrowserRouter , Routes, Route} from 'react-router-dom'
import Home from './Pages/Home'
import Products from './Pages/Products'
import About from './Pages/About'
import Contact from './Pages/Contact'
import DashboardLayout from './Components/DashboardLayout'
import Login from './Pages/Login'
import { ToastContainer } from 'react-toastify'
import Register from './Pages/Register'
import AddProduct from './Pages/Admin/AddProduct'
import AdminContact from './Pages/Admin/AdminContact'
import Profile from './Pages/Admin/Profile'



const App = () => {
  return (
    <>
    <BrowserRouter>
    <Routes>
      
      <Route path='/' element={<Home/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path='/products' element={<Products/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/contact' element={<Contact/>}/>
      <Route path='/Register' element={<Register/>}/>

      {/* {Dashboard} */}
      
      <Route path='/dashboard' element={<DashboardLayout/>}/>
      <Route path='/add-product' element={<AddProduct/>}/>
       <Route path='/admin-contact' element={<AdminContact/>}/>
       <Route path='/profile' element={<Profile/>}/>



    </Routes>
    
    <ToastContainer />
    </BrowserRouter>
    
    </>
  )
}

export default App