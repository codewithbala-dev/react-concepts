import  { useState,useEffect } from 'react'

function Fetchproducts() {

    const[products,setProducts]=useState([]);

    useEffect(()=>{
        fetch(`https://fakestoreapi.com/products`)
        .then((response)=>response.json())
        .then((allproducts)=> setProducts(allproducts))
    },[])

    // console.log("Products: ",products);


  return (  
      <>
      <h1>Fetch products</h1>
      <div className="products-container">
        {
            products && products.map((product)=>{
                return(
                    <div className="Single-product" key={product.id}>
                        <img src={product.image} alt="pro" />
                        <h2>{product.title}</h2>
                        <p>{product.description}</p>
                        <h1> price:{product.price}$</h1>
                        <p>ratings : {product.rating.rate}</p>
                    </div>

                )

            }
            )
        }
      </div>
        </>
  )
}

export default Fetchproducts;