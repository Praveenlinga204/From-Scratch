import React, { useMemo, useState } from 'react'

function UseMemo() {
    const [count,setCount] = useState(0)
    const squaredValue = useMemo(()=>{
        console.log('Squarevalue updated')
        return count * count
    },[count])

    return (
        <div>
            <h3>Count is:{count}</h3>
            <h3>Square root is: {squaredValue} </h3>
            <button onClick={()=>setCount(count + 1)}>Increment</button>
        </div>
    )
}

export default UseMemo
