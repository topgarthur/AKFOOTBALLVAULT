import axios from "axios"
import React, { useState } from "react"
import { Link } from "react-router-dom"
const Signup = () => {
    // declare our states here
    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [phone, setPhone] = useState("")
    const [loading, setLoading] = useState("")
    const [success, setSuccess] = useState("")
    const [error, setError] = useState("")

    const getPasswordStrength = (value) => {
        if (!value) {
            return { label: "" }
        }
        if (value.length < 4) {
            return { label: "Weak" }
        } else if (value.length < 8) {
            return { label: "Medium" }
        } else {
            return { label: "Strong" }
        }
    }

    const strength = getPasswordStrength(password)
    // function to handle submit 
    const handlesubmit = async (e) => {
        e.preventDefault()
        setLoading("Please wait...")
        // create empty digital envelope to store user inputs 
        const formdata = new FormData()
        // append/add 
        formdata.append("username", username)
        formdata.append("email", email)
        formdata.append("password", password)
        formdata.append("phone", phone)
        try {
            const response = await axios.post("https://higgs.alwaysdata.net/api/signup", formdata)
            setSuccess(response.data.message )
            setLoading("")

        } catch (error) {
            setError(error.message)
            setLoading("")

        }

    }

    return (
        <div className="row auth-page justify-content-center">
            <div className="col-md-6 auth-card">
                <h1 className="auth-title">Sign up</h1>
                <p className="auth-subtitle">
                    Create your account and get access to the latest football kits and exclusive drops.
                </p>
                <h2 className="text-warning">{loading}</h2>
                <h2 className="text-success">{success}</h2>
                <h2 className="text-danger">{error}</h2>

                <form action="" onSubmit={handlesubmit}>
                    <input type="text" className="form-control auth-input" placeholder="👤 Enter username" onChange={(e) => setUsername(e.target.value)} /><br />
                    <input type="email" className="form-control auth-input" placeholder="📧 Enter email" onChange={(e) => setEmail(e.target.value)} /><br />
                    <input type="password" className="form-control auth-input" placeholder="🔑 Enter password" onChange={(e) => setPassword(e.target.value)} /><br />
                    {password && (
                        <p className="mb-3 text-light">
                            Password Strength:{" "}
                            <span className={strength.label === "Weak" ? "text-danger" : strength.label === "Medium" ? "text-warning" : "text-success"}>
                                {strength.label}
                            </span>
                        </p>
                    )}
                    <input type="tel" className="form-control auth-input" placeholder="📞 Enter phone" onChange={(e) => setPhone(e.target.value)} /><br />
                    <p className="auth-terms-note">
                        By continuing, you confirm that you have read and agreed to our{" "}
                        <Link to="/legal/terms">Terms & Conditions</Link> and <Link to="/legal/privacy">Privacy Policy</Link>.
                    </p>
                    <button type="submit" className="btn auth-submit-btn w-100">
                        Sign Up
                    </button><br />
                    <p className="auth-switch-link">Already have an account? <Link to="/signin">Sign in</Link></p>



                </form>
            </div>

        </div>
    )
}
export default Signup