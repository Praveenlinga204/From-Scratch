export default function Fruit({name,price,emoji}){
    return (
        <>
            {price>=11 ? (<li><h1>{emoji} {name} {price}</h1></li>):("No item Found")}
            </>
    )
    
   
}