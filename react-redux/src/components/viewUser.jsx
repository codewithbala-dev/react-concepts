import { useSelector,useDispatch } from "react-redux";
import { deleteUser } from "./userSlice";

function ViewUser() {

  const usersname=useSelector((state)=>state.Allusers)

  const dispatch=useDispatch()
  function handleDeleteUser(index){
    dispatch(deleteUser(index))
  }

  return (
    <>
      <h1>ViewUser Component</h1>
      {
        usersname.map((name,index)=>{
          return (
            
              <div key={index}>
                <h1>{name}</h1>
                <button id="deletebtn" onClick={()=>handleDeleteUser(index)}>
                  Delete
                </button>
              </div>
            
          );
        })
      }

    </>
  )
}

export default ViewUser