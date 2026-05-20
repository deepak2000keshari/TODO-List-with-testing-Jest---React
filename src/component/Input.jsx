import React from "react"
export default React.memo(function Input(props) {
 return (
   <>
   <div style={{display: "inline-flex"}}>
     <label htmlFor={props.id}>{props.label}</label>
     <div>
     <input id = {props.id} type = {props.type} className = {props.classes} style = {props.styles} value = {props.value} onChange={props.event} checked ={props.type === "checkbox" ? props.value : undefined}/>
     <br/>
     <span style={{color:"Red"}}>{props.error ?? ''}</span>
     </div>
    </div>
   </> 
 )
})