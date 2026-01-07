import Fruit from "./Fruit"
export default function Fruits() {
    //const Fruits =["Apple","Bannana","Mango", "Orange"]
    const Fruits = [
        { name: "Apple", price: 10, emoji: "🍎" },
        { name: "Banana", price: 10, emoji: "🍌" },
        { name: "Mango", price: 10, emoji: "🥭" },
        { name: "Orange", price: 10, emoji: "🟠" }
    ]
    return <div>
        <ul>
            {Fruits.map((fruit =>
                <Fruit key={fruit.name}
                    emoji={fruit.emoji}
                    name={fruit.name}
                    price={fruit.price} />
            ))}
        </ul>

    </div>
};