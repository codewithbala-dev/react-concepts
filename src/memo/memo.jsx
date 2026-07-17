import React, { useMemo, useState } from 'react'


function Memohook() {

    let [count,setCount] = useState(1);
    let memoizedvalue= useMemo(()=>calculation(2),[]);
    function calculation(num){
        for(let i=0; i<400;i++){
            for( let j=0;j<800;j++){
                num = num+2;
            }
        }
        return num;
    }
    console.log('Component loaded');
  return (

    <>
    <h1>Memohook</h1>
    <h2> the value is{memoizedvalue}</h2>

    <button onClick={()=>setCount(count+1)}>Increment {count}</button>
        </>
  )
}

export default Memohook