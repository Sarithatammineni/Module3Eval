import {usestate} from "react";
import {useNavigate} from "react-router-dom";

const users=[
    {
    role:"admin",
    email:"admin@gmail.com",
    password:"admin1234",
    },
    {
        role:"customer",
        email:"customer@gmail.com",
        password:"customer1234",
    
    },
];

function login(){
    const [email,setEmail]=usestate("");
    const[password,setPassword]=usestate("");
    const navigate =useNavigate();

    const handleLogin =() => {
        const user =users.find(
            (u) => u.email ===email && u.password===password

        )
    if(!user){
        alert("Invalid email or password");
        return;
    }
    localStorage.setItem("role",user.role);

    if(user.role==="admin"){
        navigate("/admin/dashboard");

    }
    else{
        navigate("/customers/dashboard");

    }
    };
    return(
        <div style={{padding:"40px"}}>
            <h2>Login page</h2>
            <input type="email" placeholder="Email" onChange={(e)=> setEmail(e.target.value)}
            />
            <br/><br/>
            <button onClick={handleLogin}>Login</button>
        </div> 
           )
    }
export default login;

