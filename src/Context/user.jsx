import React, { useContext } from 'react'
import { MyContext } from './context';

function User() {
    let result = useContext(MyContext);
  return (
    <>
    <h1>UserName is {result}</h1>

    </>
  )
}

export default User;