import React,{useState,useEffect} from 'react'
import UseFetch from './UseFetch'

function CustomHook() {
   
    const [data] = UseFetch('https://jsonplaceholder.typicode.com/todos') 
    
    
    return (
        <div>
             {data &&
        data.map((item) => {
          return <p key={item.id}>{item.id}  {item.title} {item.userId}</p>;
        })}
        </div>
    )
}

export default CustomHook
