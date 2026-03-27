'use client'

import { useState } from "react"

export default function Signup(){
    const [username,setusername] = useState("");
    const [pass,setpass] = useState("");

    async function submitHandler(){
        const data = {
            username,
            pass
        } 
        const res = await fetch("http://localhost:3001/signup",{
            body:JSON.stringify(data),
            method:"post",
            headers:{
                'Content-type': 'application/json'
            },
            credentials:'include'
        })
        const resdata = await res.json();
        console.log(resdata)
    }

    return <>
        <div>
            <input type="text" onChange={ (e) => setusername(e.target.value) }  placeholder="username"/>
            <input type="text" onChange={ (e) => setpass(e.target.value) }  placeholder="pass"/>
            <button onClick={submitHandler}>Submit</button>
        </div>
    </>
}