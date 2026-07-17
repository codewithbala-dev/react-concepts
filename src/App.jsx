// import Student from "./proops/student";
// import Studentdetails from "./proops/studentdetails";
// import Header from "./components/header";
// import Button from "./components/button";
// // hooks 
//  import ContextHook from "./Context/context";
// import Memohook from "./memo/memo";
// import EffectHook from "./Effect/effect";
// import StateHook from "./Hooks/State"

// import Fetchproducts from "./Api Handling/fetch products"
// import FetchUser from "./ApiCrud/FetchUser"
import { Route, Routes } from "react-router-dom"
import Lifecycle from "./Lifecycle"
import Navbar from "./react-router/navbar"
import Home from "./pages/router/Home"
import About from "./pages/about"
import Default from "./pages/router/Default"
import User1 from "./nestedpages/User1"
import User2 from "./nestedpages/User2"

//  import Greet from "./conditional render/greet";
// import Login from "./conditional render/login";
// import Form from "./formHandling/form"
// import ClassState from "./Hooks/ClassState"
// import Default from "./ListandKeys/default"

 function App() {
//   let name ="Balamurugan";
//   let age="21";

{/* conditional rendering */}

// let isLoggin=true;
// if(isLoggin){
//   return <Greet />
// }
// else{
//   return <Login />
// }
 return(
  <div>
     {/* //proops */}
        {/* <Student data1={name} data2={age}/>
//       <Student data1={"Selva"} data2={50}/> 
//       <Studentdetails /> */}

       {/* demo */}
        {/* Components */}
       {/*  <Button />
//       <Header />*/}

      {/* <StateHook /> */}
       {/* <EffectHook /> */}
       {/* <ContextHook /> */}
      {/* <Memohook /> */}

       {/* <Default/> */}

       {/* <ClassState/> */}

     {/* <Form/> */}


{/* <Fetchproducts />
 */}
 {/* <FetchUser/> */}
 {/* <Lifecycle /> */}

 {/* React Router */}
 <Navbar />
   <Routes>
      <Route path="home" element={<Home />} />
      <Route path="about us" element={<About />} >  
      {/* nested react router  */}
         <Route path="User1" element={<User1 />} />  
         <Route path="User2" element={<User2 />} />

      
      </Route>



      <Route path="/" element={<Default /> } />
         

      



   </Routes>



    </div> 
  )
 }

export default App