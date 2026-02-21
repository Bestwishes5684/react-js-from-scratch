import { useState } from "react"
export default function Header(){
  
  const [now,setNow]=useState(new Date())
  
    setInterval(()=>setNow(new Date()),1000)
  return(
    <header className='App-header'>
         <h3>My stite</h3> 
        <span>Время сейчас:{now.toLocaleTimeString() }</span>
    </header>

  )
}