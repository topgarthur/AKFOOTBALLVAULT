import axios from "axios"
import React,{useState} from "react"
import { Link, useNavigate } from "react-router-dom"
const Signin =()=>{
  let navigate = useNavigate();
  // declare the two states here 
  const[email,setEmail]=useState("")
  const[password,setPassword]=useState("")
  const[loading,setLoading]=useState("")
  const[success,setSuccess]=useState("")
  const[error,setError]=useState("")
  // function to handle submit 
  const handlesubmit=async (e)=>{
    e.preventDefault()
    setSuccess("")
    setError("")
    setLoading("Please wait...")
    // create empty digital envelope to store user inputs 
    const formdata=new FormData()
    // append 
    formdata.append("email",email)
    formdata.append("password",password)
    try {
      const response=await axios.post("https://higgs.alwaysdata.net/api/signin",formdata)
      const payload = response.data || {}
      // if login/signin is successful we save user to localStorage
      // nb:redirect user to homepage(getproducts) 
      if (payload.user){
        // login success 
        setSuccess(payload.message || "Sign in successful.")
        localStorage.setItem("user", JSON.stringify(payload.user))
        window.dispatchEvent(new Event("vault-auth"))
        // redirect user to homepage(getproducts) 
        navigate("/")
      } 
      else{
        // login failed: show readable message
        setError(payload.message || "Sign in failed. Check your email and password.")
      }
      
    } catch (error) {
      setError(error.message)
      
    
    } finally {
      setLoading("")
    }

    
  }
    return(
      <div className="row auth-page justify-content-center">
        <div className="col-md-6 auth-card">
          <h1 className="auth-title">Sign in</h1>
          <p className="auth-subtitle">Welcome back. Sign in to continue shopping.</p>
          <h2 className="text-warning">{loading}</h2>
          <h2 className="text-success">{success}</h2>
          <h2 className="text-danger">{error}</h2>
          
          <form action="" onSubmit={handlesubmit}>
            <input type="email" className="form-control auth-input" placeholder="📧 Email" onChange={(e)=>setEmail(e.target.value)} /><br />
            <input type="password" className="form-control auth-input" placeholder="🔑 Password" onChange={(e)=>setPassword(e.target.value)} /><br />
            <p style={{ textAlign: "left" }}>
            <input type="checkbox" /> Remember me
            </p>
            
            <button type="submit" className="btn auth-submit-btn w-100">Sign in</button>
            <p className="auth-switch-link">Don't have an account? <Link to="/signup">Sign up</Link></p>

          </form>

        </div>
      </div>
    )
}
export default Signin
