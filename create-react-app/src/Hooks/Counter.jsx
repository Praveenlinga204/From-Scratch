import React, { useState } from 'react'

function Counter() {
    const [name, setName] = useState({ firstname: "", lastname: "" })

    return (
        <div>
            <form>
                <input type="text" onChange={(e) => { setName({ ...name, firstname: e.target.value }) }} />
                <input type="text" onChange={(e) => { setName({ ...name, lastname: e.target.value }) }} />
            </form>
            <h3>FirstName:{name.firstname} <hr />lastname:{name.lastname}</h3>
        </div>
    )
}

export default Counter;
