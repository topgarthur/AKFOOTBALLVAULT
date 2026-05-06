import React, { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"

const Navbar = () => {
    const navigate = useNavigate()
    const [user, setUser] = useState(null)

    const readUser = () => {
        try {
            const raw = localStorage.getItem("user")
            setUser(raw ? JSON.parse(raw) : null)
        } catch {
            setUser(null)
        }
    }

    useEffect(() => {
        readUser()
        window.addEventListener("vault-auth", readUser)
        return () => window.removeEventListener("vault-auth", readUser)
    }, [])

    const handleLogout = () => {
        localStorage.removeItem("user")
        setUser(null)
        window.dispatchEvent(new Event("vault-auth"))
        navigate("/")
    }

    return (
        <section className="row nav-wrap">
            <div className="col-md-12 px-0">
                <nav className="navbar navbar-expand-md custom-nav">
                    <Link to="/" className="navbar-brand brand-mark">
                        <span className="brand-logo" aria-hidden="true">
                            AK
                        </span>
                        <span className="brand-name">AKFOOTBALLVAULT</span>
                    </Link>
                    <button
                        className="navbar-toggler border-0"
                        data-bs-target="#navbarcollapse"
                        data-bs-toggle="collapse"
                        aria-label="Toggle navigation"
                    >
                        <span className="navbar-toggler-icon nav-toggler-icon"></span>
                    </button>

                    <div className="collapse navbar-collapse" id="navbarcollapse">
                        <div className="navbar-nav nav-main-links">
                            <Link to="/jerseys" className="nav-link nav-underline-link">
                                Jerseys
                            </Link>
                            <Link to="/boots" className="nav-link nav-underline-link">
                                Boots
                            </Link>
                            <Link to="/balls" className="nav-link nav-underline-link">
                                Balls
                            </Link>
                            <Link to="/gloves" className="nav-link nav-underline-link">
                                Gloves
                            </Link>
                            <Link to="/about" className="nav-link nav-underline-link">
                                About Us
                            </Link>
                        </div>

                        <div className="navbar-nav ms-auto align-items-md-center gap-2">
                            {user ? (
                                <button type="button" className="btn nav-logout-btn" onClick={handleLogout}>
                                    Logout
                                </button>
                            ) : (
                                <Link to="/signin" className="btn nav-signin-btn">
                                    Sign in
                                </Link>
                            )}
                        </div>
                    </div>
                </nav>
            </div>
        </section>
    )
}

export default Navbar
