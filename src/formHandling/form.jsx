import { useState } from "react";
function Form() {

     const [name,setName]=useState('');
     const [password,setPassword]=useState('');

     function handleFormSubmit(e){
        e.preventDefault()
        console.log(name);
        console.log(password);
     }
   
  return (

     <>
    <h1>Form Handling in React</h1>
    <form onSubmit={handleFormSubmit}>
        <label> Enter Your Name : </label>
        <input type="text" placeholder="Name......." value={name} onChange={(e)=>setName(e.target.value)}/> <br />

         <label> Enter Your Password : </label>
        <input type="password" placeholder="password......." value={password} onChange={(e)=>setPassword(e.target.value)} /> <br />
        
    <button>Submit</button>
  
  
  
  
    </form>

    </>
  )
}

export default Form