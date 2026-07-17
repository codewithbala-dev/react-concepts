import React, { createContext } from 'react'
import User from './user';

export  let MyContext=createContext();
function ContextHook() {

    let Username='React js';
  return (
    <>
    <h1>ContextHook</h1>
    <MyContext.Provider value={Username}>
        <User/>
    </MyContext.Provider>
    </>
  )
}

export default ContextHook