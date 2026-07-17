import { useEffect,useState } from "react"

function FetchUser() {
    // get
    const[users,setUsers]=useState([]);
    // ADD method
    const[name,setName]=useState([]);
    const[city,setCity]=useState([]);
    const[website,setWebsite]=useState([]);
    //edit method
    const[editUserData,setEditUserData]=useState(null);


// GET method
useEffect(()=>{
    fetch("https://jsonplaceholder.typicode.com/users")
    .then((response)=>response.json())
    .then((allUsers)=>setUsers(allUsers))
    .catch((err)=>console.log(err))
},[])
// ADD Method , post method
function handlesubmit() {
    // console.log(name);
    // console.log(city);
    // console.log(website);
// form data validation
    const userName = name.trim();
    const userCity = city.trim();
    const userWebsite = website.trim();
    // console.log(userName,userCity,userWebsite);
    if(userName && userCity && userWebsite){  // chexks empty or not
        fetch(`https://jsonplaceholder.typicode.com/users`, {
            method:"POST",
            headers:{
                'Content-Type' : 'application/json'
            },
            body:JSON.stringify({
                username:userName,
                address:{
                    city:userCity
                },
                website:userWebsite,
            })
        })
        .then((response)=>response.json())
        .then((newUser)=>setUsers([...users,newUser]))// already existing data and new data to add
    }
}

// Delete method
function handleDeleteUser(id){
        fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
            method:"DELETE",
        })
        .then(()=>setUsers(users.filter((user)=> user.id !==id )))
}
 
// edit method
function editUser(editUser){
//  console.log(editUser)
setName(editUser.username);
setName(editUser.address.city);

setName( editUser.website);

}


  return (
    <div>
       <h1> FetchUser</h1>
         {/* Add Method */}
       <label>Enter your name: </label>
       <input type="text" placeholder="Name....." value={name} onChange={(e)=>setName(e.target.value)}/> <br />
       <label>Enter your city: </label>
       <input type="text" placeholder="city....."value={city} onChange={(e)=>setCity(e.target.value)}/> <br />
       <label>Enter your Website: </label>
       <input type="text" placeholder="website....."value={website} onChange={(e)=>setWebsite(e.target.value)}/> <br />
       <button onClick={handlesubmit}>{editUserData ? 'editUser' : 'Add new User'}</button>


 {/* GET method */}
        <table>
            <thead>
                <tr>
                    <th>S .No</th>
                    <th>UserName</th>
                    <th>UserCity</th>
                    <th>User Website</th>
                    <th>updates</th>

                </tr>
            </thead>
            <tbody>
                {
                    users.map((user)=>{
                        return(
                            <tr  key={user.id}>
                                <td>{user.id}</td>
                                <td>{user.username}</td>
                                <td>{user.address.city}</td>
                                <td>{user.website}</td>
                                <td>
                                    <button onClick={()=>editUser(user)}>Edit</button>
                                    {/* delete  */}
                                    <button onClick={()=>handleDeleteUser(user.id)}>Delete</button>
                                </td>
                                
                            </tr>
                        )
                    })
                }
            </tbody>
        </table>
       



        </div>
  )
}

export default FetchUser