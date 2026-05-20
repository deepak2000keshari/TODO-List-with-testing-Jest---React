import React from "react"
export default React.memo(function (props) {
    return (
        <ul className={props.classes} id = {props.id} style = {props.styles}>
            {props.children}
        </ul>
    )
})