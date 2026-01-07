import React from 'react'
import { Suspense } from 'react'
import Form from './Form'

function Suspence() {
    return (
        <div>
            <Suspence fallback={<div>Loading....</div>}>
              <Form/>
            </Suspence>
            
        </div>
    )
}

export default Suspence
