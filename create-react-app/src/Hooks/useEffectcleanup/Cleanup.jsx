import React,{useState} from 'react'
import CompA from './CompA'
import CompB from './CompB'

function Cleanup() {
    const[toggle,setToggle]=useState(true)
    return (
        <div>
            <button onClick={()=>{setToggle(!toggle)}}>Show/hide Component A</button>
            {toggle ? <CompA/> : null}
            <CompB/>
        </div>
    )
}

export default Cleanup
