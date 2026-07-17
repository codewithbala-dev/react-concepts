import React from 'react'
import { Link, Outlet } from 'react-router-dom'

function About() {
  return (
    <>
    <h1>About Page</h1>
    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.
     Doloribus doloremque aliquam tempora voluptate aliquid 
     temporibus similique a debitis accusantium pariatur velit 
     molestiae adipisci reiciendis,
     alias tempore nesciunt. Voluptatum, autem voluptate!</p>
     <h3>Lorem ipsum dolor sit amet consectetur adipisicing elit. 
        Ipsum error, tempora voluptatum aperiam esse libero officia? Itaque cupiditate blanditiis neque officia 
        aut dignissimos accusamus, veritatis aperiam, cum totam reiciendis dolorem!</h3>
   {/* //Nested React router */}
        <Link to={"user1"}>user - 1</Link> <br />
        <Link to={"user2"}>user - 2</Link>

        <hr />
        <Outlet />
        
    </>
  )
}

export default About