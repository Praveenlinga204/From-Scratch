import React,{useState} from 'react'
function Form() {
    const[name,setName]=useState({firstname:"",lastname:"",email:""});
    function subbmit(e){
     e.preventDefault();
     console.log(name)
    }
    return (
        <div>
            <h1>Form no#1</h1>
            <form>
                <input type="text"  value={name.firstname} onChange={(e)=>{setName({...name,firstname:e.target.value})}}/><br></br>
                <input type="text"  value={name.lastname} onChange={(e)=>{setName({...name,lastname:e.target.value})}}/><br></br>
                <input type="text" value={name.email} onChange={(e)=>{setName({...name,email:e.target.value})}} />
            </form>
            <button onClick={(e)=>{subbmit(e)}}>Add</button>
            <h1>Typing here:{name.firstname} {name.lastname} {name.email}</h1>
        </div>
    )
}

export default Form;
