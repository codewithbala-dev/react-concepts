import React, { useState } from 'react';

function StateHook() {
    const[name,setName]= useState('JavaScript');
    function handleState(){
  setName("Hello world");
}
  return (
    <>
    <h2>StateHook</h2>
    <h2> The Name is {name}</h2>
    {/* <button onClick={()=> setName('React ')}> click me!</button> */}
    {/* or */}
    <button onClick={handleState}>Change me!</button>
    </>
  )
}

export default StateHook