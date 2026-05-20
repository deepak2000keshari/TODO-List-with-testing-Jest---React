import {useState } from 'react'
import Input from './Input';
import Button from './Button';
import React from "react";
export default React.memo(function ListItem(props) {
  const Statuschange = (e,id) =>{
      const targeValue = e.target.checked;
      const currItem = props.data.find(
        (item) => item.id === id
      );
      const modifyObj = {
        ...currItem,
        completed: targeValue
      };
      const key = props.data.findIndex(
        (item) => item.id === id
      );
      props.data[key]=modifyObj;
      props.setData(props.data);
  }

  const Delete = (id,value)=> {
    const confirm = window.confirm(`Do you want Delete this Todo: ${value}`);
    if (confirm) {
      const data = props.data.filter((item) => item.id !=id);
      props.setData(data);
    }
  }
  return (
    props.data && (
      props.data.map((item,index)=>{
        return (
          <li key= {index} style = {{  
            display:'flex',
            gap:"20px",
            marginTop: "10px",
           }}>
            <span style={{minWidth:"150px"}}>{item.name}</span>
            <Input label ="Completed" type = "checkbox" classes = "" id="checekedbox" event = {(e)=> Statuschange(e,item.id)}/>
            <Button testId = "-" text = "-" classes = "delete" id= "delete" styles = {{background:"Red",color:"white",marginLeft:"10px",cursor:"pointer"}} event= {(e) => Delete(item.id,item.name)} />
          </li>
        )
      })
    )
  )
})