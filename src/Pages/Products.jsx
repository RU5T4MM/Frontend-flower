import React, { useEffect, useState } from 'react'
import Card from '../Components/Card'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import '../Components/CSS/Product.css'


const Products = () => {

  const [product,setProduct]=useState([])

  useEffect(()=>{
    fetch('products.json')
    .then((res)=>res.json())
    .then((data)=>{


      
      setProduct(data)
      console.log(data);
      
    })
    .catch((error)=>console.log(error))
  },[])
  return (
    <>
    <Header/>
    <div>
      <h2 style={{textAlign:"center"}}>Products</h2>
      <div className='product-container'>
        {product.map((item)=>{
          <Card key={item._id} product={item}/>
        })}
        
      </div>
    </div>
    <Footer/>


    
    </>
  )
}

export default Products