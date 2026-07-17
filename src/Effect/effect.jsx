import { useEffect, useState } from "react";

function EffectHook(){

    const[count,setCount]= useState(1);
   
    useEffect(()=> {
        console.log("Hi i am sideeffect hook");
    },[])

    return(
  <>
<h1> Use Effect Hook </h1>

<button onClick={()=>setCount(count+1) }>Click me{count} </button>
  </>
    );
}

export default EffectHook;