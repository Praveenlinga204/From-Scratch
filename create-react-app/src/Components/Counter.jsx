import React,{useState} from 'react'

function Counter() {
    const [count,setCount]=useState(0 )
    const [incrementBY,setincrementBy]=useState(1)
    function clicking(){
        setCount(count + incrementBY)
    }
    function clickingg(){
        setCount(count - incrementBY)
    }
    function Incby(){
        setincrementBy(incrementBY + 1)
    }
    function Decby(){
        setincrementBy(incrementBY-1)
    }
    return (
        <div>
           <h1>{count}</h1>  <br></br>
            <button onClick={clicking}>Incre</button>
            <button onClick={clickingg}>Decre</button>
         
          <h1>Incrementing by:{incrementBY}</h1>
          <button onClick={Incby}>IncrementBy</button>
          <button onClick={Decby}>DecrementBy</button>

        </div>
    )
}

export default Counter
