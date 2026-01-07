import React from 'react'

function ConditionalComponent() {
  let display = true;
  let message = display ? "Correct":"Wrong";
  return message;
}

export default ConditionalComponent
