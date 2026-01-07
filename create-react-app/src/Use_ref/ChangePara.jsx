import React,{useRef} from 'react'

function ChangePara() {
    const changeContent = useRef(null)
    const changeme = ()=>{
        changeContent.current.innerText = 'Now the content of the text is changed';
        changeContent.current.style.color = 'red';
    }
    return (
        <div>
            <p  ref={changeContent}>Welome!</p>
            <button onClick={changeme}>Click me!</button>
        </div>
    )
}

export default ChangePara;
