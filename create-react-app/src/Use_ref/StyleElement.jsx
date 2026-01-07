import React, {useRef } from 'react'

function StyleElement() {
    const colorParagraph = useRef('');
    const colors = [
        "#FF5733", // red-orange
        "#33FF57", // green
        "#3357FF", // blue
        "#F1C40F", // yellow
        "#9B59B6", // purple
        "#1ABC9C", // teal
        "#E74C3C", // red
        "#2ECC71", // light green
        "#3498DB", // sky blue
        "#34495E"  // dark blue
    ];

    

    const styleParagraph = () => {
        const randamColor = Math.floor(Math.random() * colors.length)
        colorParagraph.current.style.color = colors[randamColor]
    }

    return (
        <div>
            <button onClick={() => { styleParagraph()}}>Click me!</button>
            <p ref={colorParagraph}>Welcome back to the channel</p>
        </div>
    )
}

export default StyleElement
