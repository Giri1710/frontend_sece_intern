import {useState} from "react";
function Support() {
  const [email,setemail] = useState("")
  const [password,setpassword] = useState("")

  let sendlogindetails = async(e)=>{
    e.preventDefault()
    try{
      let response = await fetch("http://localhost:3000/api/login",{
      method : 'POST',
      headers:{
        "Content-Type":"application/json"
      },
      body:JSON.stringify({email,password})
    })
    let finalresponse = await response.json()
    alert(finalresponse.msg)
    localStorage.setItem("token",finalresponse.token)
    }catch(err){
      console.log(err)
    }
  }
    return (
    <div className="grid min-h-screen grid-cols-1 md:grid-cols-3 items-center p-4">
      <div></div>

      <div>
        <form onSubmit={sendlogindetails} style={{textAlign: "center"}} className="grid gap-4 rounded-lg bg-white p-8 shadow-md"><br></br>
        <input onChange={(e)=>{setemail(e.target.value)}} placeholder = "email" type = "email"/><br></br>
        <input onChange = {(e)=>{setpassword(e.target.value)}} placeholder = "password" type = "password"/><br></br>
        <button type='submit'>Login</button>
        </form >
      </div>
      <div></div>
    </div>
  )
}

export default Support