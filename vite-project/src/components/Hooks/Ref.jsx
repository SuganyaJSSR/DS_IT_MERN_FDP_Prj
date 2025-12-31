import { useEffect, useRef, useState } from "react"
import { Link } from "react-router-dom"

const Ref=() => {
    const [chromePage,moveChromePage]=useState("")
    var prevRender=useRef()
    useEffect(()=>{
        prevRender.current=chromePage
    },[chromePage])

    return(
        <div>
            <h1>Enter a Website Name</h1>

            <input type="text" onChange={(e)=>moveChromePage(e.target.value)}/>
            <h3>The current page render is {chromePage}</h3>
            <h3>The previous page render is {prevRender.current}</h3>
            <div><Link to="/learn-react">Back to Learning React</Link></div>
        </div>
    )
}
export default Ref