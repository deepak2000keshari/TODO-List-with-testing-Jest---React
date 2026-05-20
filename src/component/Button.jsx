import React from "react"

function Button(props) {
    return (
        <button data-testid = {props.testId} id = {props.id} className = {props.classes} style= {props.styles} onClick={props.event}>{props.text}</button>
    )
} 

export default React.memo(Button);