import React,{useEffect} from 'react'

function CompA() {
    useEffect(()=>{
        //effect goes here
        console.log('Effect goes here');
       const timerId= setInterval(() => {
            console.log('API call executed')
        }, 2000);
        return()=>{
            //Cleanup goes here
            console.log('cleanup goes here')
            clearInterval(timerId);
        }
    },[])
    return (
        <div>
            <h1>Component A</h1>
            <hr />
        </div>
    )
}

export default CompA
