import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
  const [email,setEmail] = useState("")
  const [password,setPassword] = useState("")
  const navigate =useNavigate()
  const handleLogin = async(e) =>{
    e.preventDefault()
    const req = await axios.post("http://localhost:3001/login",{
      email:email,
      password:password
    })
    console.log(req);
    console.log(req.data);
    console.log(req.data.isLogin,req.data.Msg);
    const isLogin = req.data.isLogin
    const message = req.data.Msg
    if (isLogin){
      alert(message)
      navigate("/")
    }
    else{
      alert(message)
    }
  }
  return (
    <section>
      <h1>Login to MERN FDP</h1>
      <form onSubmit={handleLogin}>
        <label htmlFor="email ID">Email ID </label>
        <input type="email" id="ename" name="email" onChange={(e)=>setEmail(e.target.value)}/>
        <br />
        <br />
        <label htmlFor="password">Password </label>
        <input type="password" id="pwd" name="pwd" onChange={(e)=>setPassword(e.target.value)}/>
        <br />
        <br />
        <button>Login</button>
        <button>Cancel</button>
        <p>
          If not registered user, <Link to="/register">register</Link> and then
          login
        </p>
      </form>
    </section>
  );
};
export default Login;
