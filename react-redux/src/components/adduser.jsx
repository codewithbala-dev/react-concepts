import { useState } from "react";
import { useDispatch } from "react-redux";
import { addUser } from "./userSlice";

function Adduser() {
  const [inputData, setInputData] = useState("");

  const dispatch = useDispatch();

  function handleUser() {
    if (inputData.trim()) {
      dispatch(addUser(inputData));
      setInputData(""); // Clear input after adding
    }
  }

  return (
    <>
      <h1>Add User Component</h1>

      <label>Enter the UserName:</label>
      <br />

      <input
        type="text"
        placeholder="UserName....."
        value={inputData}
        onChange={(e) => setInputData(e.target.value)}
      />
      <br />

      <button onClick={handleUser}>Add New User</button>
    </>
  );
}

export default Adduser;