'use client'
import {Container } from "@mui/material";
import { useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css'
import "../styles/global.scss"
import MenuLado from "@/components/MenuLado";
const traducao:any={
  positive:"Positivo",
  neutral:"Neutro",
  negative:"Negativo"
}
export default function Home() {
  const [texto,setTexto]=useState("")
    const [resultado,setResultado] = useState<any>(null)

  async function enviarTexto(){
    const resultado=await fetch("/api/",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({texto:texto})})
    const data=await resultado.json()
    setResultado(data)
    console.log(data)
    
  }
  let confi=null

  if(resultado){
  const score=[resultado[0][0].score];
  const conf=+score*100
  const confi=conf.toPrecision(2)

  }
  return (
    <div>
        <MenuLado/>
      <div>
      
        <Container maxWidth="sm" className="container">
          <p>Sentimento do Dia</p>
        <input type="text" value={texto} onChange={(e)=>setTexto(e.target.value)} />
        <button className={`buttonP ${!texto ? "desativado":""}`} onClick={texto ? enviarTexto:undefined}  disabled={!texto} >Analisar</button>
        
     
      {resultado &&( <p className="resultado">{traducao[resultado[0][0].label]},{confi}%</p>

      )} 
         </Container>
      </div>
          </div>
  );
}
