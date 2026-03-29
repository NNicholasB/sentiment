import { createClient } from "@/lib/supa/client";
import { useEffect, useState } from "react";

export default function Menu(){
const supa=createClient()
const [nome,setNome]=useState("")
const [email,setEmail]=useState("")
const [password,setPassword]=useState("")
const [user,setUser]=useState<any>()
  const [open,setOpen] = useState(false)
const [modo,setModo] = useState<"login" | "register">("login")
useEffect(()=>{
    async function getUser(){
        const {data}= await supa.auth.getUser()
        setUser(data.user)
    }
    getUser()
},[])
async function loginGoogle() {
    await supa.auth.signInWithOAuth({
        provider:"google"
    })
    
}
async function register(){
    const {error,data}=await supa.auth.signUp({
        email,password
    })
    if(error){
        alert(error.message)
    }
}

async function logout() {
    await supa.auth.signOut()
    setUser(null)    
}
async function login(){
    const {error,data}= await supa.auth.signInWithPassword({
        email,password
    })
    if(error){
        alert(error.message)
    }
}return(

<div>

<button onClick={()=>setOpen(!open)}>
Login
</button>

{open && (

<div>

{modo === "login" && (

<div>

<label>Email</label>
<input onChange={(e)=>setEmail(e.target.value)} />

<label>Senha</label>
<input type="password" onChange={(e)=>setPassword(e.target.value)} />

<button onClick={login}>
Entrar
</button>

<p>
Não tem conta?
<button onClick={()=>setModo("register")}>
Registrar
</button>
</p>

</div>

)}

{modo === "register" && (

<div>

<label>Nome</label>
<input onChange={(e)=>setNome(e.target.value)} />

<label>Email</label>
<input onChange={(e)=>setEmail(e.target.value)} />

<label>Senha</label>
<input type="password" onChange={(e)=>setPassword(e.target.value)} />

<button onClick={register}>
Criar conta
</button>

<p>
Já tem conta?
<button onClick={()=>setModo("login")}>
Login
</button>
</p>

</div>

)}

</div>

)}

</div>

)


}