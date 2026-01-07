import React from 'react'
function Hello({data}) {

    return (
        <div>
            <h1>{data.name} {data.message} {data.seatNumber}</h1>
        </div>
    )
}

export default Hello;
