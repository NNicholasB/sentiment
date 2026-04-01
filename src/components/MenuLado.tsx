import { createClient } from "@/lib/supa/client";
import { AuthChangeEvent, Session } from "@supabase/supabase-js";
import { useEffect, useState } from "react";
import "@/styles/menuAuth.scss";

export default function Menu(){
const supa=createClient()
const [nome,setNome]=useState("")
const [email,setEmail]=useState("")
const [password,setPassword]=useState("")
const [user,setUser]=useState<any>(null)
  const [open,setOpen] = useState(false)
const [modo,setModo] = useState<"login" | "register">("login")
useEffect(()=>{
    async function getUser(){
        const {data}= await supa.auth.getUser()
        setUser(data.user)
    }
    getUser()
    const {data:listener}=supa.auth.onAuthStateChange((event:AuthChangeEvent,session:Session|null)=>{
        setUser(session?.user ?? null)
    })
    return()=>{
        listener.subscription.unsubscribe()
    }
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

<div className="menuAuth">

<button className="menuButton"onClick={()=>setOpen(!open)}>
Login
<div className="avatar">
N"TESTE"
</div>

</button>



{open && (

<div className="dropdownCard">

{modo === "login" && (

<div>

<label>Email</label>
<input className="form-control inputAuth" onChange={(e)=>setEmail(e.target.value)} />

<label>Senha</label>
<input className="form-control inputAuth" type="password" onChange={(e)=>setPassword(e.target.value)} />

<button className="loginBtn" onClick={login}>
Entrar
</button>
<button className="googleBtn" onClick={loginGoogle}>
Entrar com Google
</button>
<p>
Não tem conta?
<button  className="linkBtn" onClick={()=>setModo("register")}>
Registrar
</button>
</p>

</div>

)}

{modo === "register" && (

<div>

<label>Nome</label>
<input  className="form-control inputAuth" onChange={(e)=>setNome(e.target.value)} />

<label>Email</label>
<input  className="form-control inputAuth" onChange={(e)=>setEmail(e.target.value)} />

<label>Senha</label>
<input className="form-control inputAuth" type="password" onChange={(e)=>setPassword(e.target.value)} />

<button className="loginBtn" onClick={register}>
Criar conta
</button>

<p>
Já tem conta?
<button className="linkBtn" onClick={()=>setModo("login")}>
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