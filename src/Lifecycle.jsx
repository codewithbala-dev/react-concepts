import React from "react";

class Lifecycle extends React.Component{

    constructor(){
        super();
        this.state={
            name:'Javascript',
        }
    }
    render(){
        return(
            <>
            <h1> LifeCycle</h1>
            <h2>the Name is {this.state.name}</h2>
            <button on></button>
            </>
        )
    }
}

export default Lifecycle;