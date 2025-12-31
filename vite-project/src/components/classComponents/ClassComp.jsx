import React from "react"
import FuncComp from "../functionalComponents/FuncComp"
class ClassComp extends React.Component{
    render(){
        return(
            <>
            <h3>Class Component</h3>
            <p>A Class Component is a traditional way of creating components in React using ES6 classes. It is mainly used when we need state management and lifecycle methods (before React Hooks were introduced).</p>
            <p>A Class Component is a JavaScript class that extends React.Component and must contain a render() method which returns JSX.</p>
                        <hr/>
            
        </>)
     }
}
export default ClassComp