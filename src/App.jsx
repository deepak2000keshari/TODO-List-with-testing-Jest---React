import { useEffect, useState, useTransition } from 'react'
import Input from './component/Input';
import Button from './component/Button';
import List from './component/List';
import ListItem from './component/ListItem';
import style from './assets/App.module.css';
  function App() {
    const [input, setInput] = useState('');
    const [todo,settodo]= useState([]);
    const [error,setError] = useState('');
    const [pending,startTransition] = useTransition()
    useEffect(()=> {},[todo]);
    const todoHandle = ()=> {
      if (!input) {
          setError("**Please Enter the TODO");
          return false;
      }
      startTransition(()=>{
          let data = [...todo,{id:crypto.randomUUID(),name:input,completed:false}]
          settodo(data);
          setError('');
          setInput('');
          window.alert("Successfully Added");
      })
    }
  return (
   <>
    <div className={style.containter}>
      <h1 className = {style.h1}>TODO LIST</h1>
    <Input value = {input} label ="Add todo: " type = "text" classes = "" id="name" styles ={{color:"red"}} event = {(e)=> {setInput(e.target.value),(input && setError('')) }} error = {error}/>
    <Button testId ="Add" text = {pending ? "Adding.." : "Add"} classes = {pending ? "style.buttondisplay" : ''} id= "Add" styles = {{background:"blue",color:"white",marginLeft:"10px",cursor:"pointer"}} event = {todoHandle}/>
    <div>
      <List classes = "Deepak">
        <ListItem data = {todo} setData = {settodo}/>
      </List>
    </div>
    </div>
   </>
  )
}

export default App
