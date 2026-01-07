import React,{useState,useEffect} from 'react'

function CompB() {
    const[count,setCount]=useState(0);
    useEffect(()=>{
        console.log('Effect goes here')
        return()=>{}
    },[count])
    return (
        <div>
            <h1>Component B</h1>
            <button onClick={()=>setCount(count + 1)}>Get price</button><span>Count is:{count}</span>
        </div>
    )
}

export default CompB
