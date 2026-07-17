import React from "react";

class ClassState extends React.Component{

    constructor(){
        super();
        this.state={
            name:'javascript',
            count:10
        }
    }
    render(){

    

    return(
        <>
        <h1> components with class method</h1>
        <h2>Name :{this.state.name}</h2>
        {/* Change the value */}
        <button onClick={()=>this.setState({name:'React'})}>Change Name</button>

        </>
    );
}
}

export default ClassState;