//UseEffect hook example and practice.

import React,{useState,useEffect} from 'react'

function Count() {
    const[count,setCount]=useState(0);
    const[msg,setMsg]=useState('Message updated')
    useEffect(()=>{setMsg(
        console.log('message updated'),
        console.log(msg),
        console.log('count is increased to', {count})
    )},[count,msg])
    return (
        <div>
           <button onClick={()=>{setCount(count + 1)}}>Increment</button> 
           <h2>The count value is:{count}</h2>
           <button onClick={()=>{setMsg('Msg updated on click Event')}}>update message</button>
        </div>
    )
}

export default Count
