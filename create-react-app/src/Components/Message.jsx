export default function Message(){
    function clickHandle(){
        alert ("Button Clicked")
    }
    return <div> 
        <button onClick={clickHandle}>Click</button>
    </div>
}