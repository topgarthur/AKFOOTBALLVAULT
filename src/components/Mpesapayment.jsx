import axios from "axios"
import React, { useState } from "react"
import { Link, useLocation } from "react-router-dom"

const Mpesapayment = () => {
    const { singleproduct } = useLocation().state || {}
    const imagepath = "https://arthurhiggs.alwaysdata.net/static/images/"

    const [phone, setPhone] = useState("")
    const [loading, setLoading] = useState("")
    const [success, setSuccess] = useState("")
    const [error, setError] = useState("")

    const handlesubmit = async (e) => {
        e.preventDefault()
        if (!singleproduct) return
        setLoading("Please wait...")
        const formdata = new FormData()
        formdata.append("amount", singleproduct.product_cost)
        formdata.append("phone", phone)
        try {
            const response = await axios.post("https://arthurhiggs.alwaysdata.net/api/mpesa_payment", formdata)
            setSuccess(response.data.message)
            setLoading("")
        } catch (err) {
            setError("something went wrong")
            setLoading("")
        }
    }

    if (!singleproduct) {
        return (
            <div className="row home-page justify-content-center">
                <div className="col-md-8 flat-form-panel p-4">
                    <h1 className="text-light">No product selected</h1>
                    <p className="text-light text-start">Go back to the shop and choose a product first.</p>
                    <Link to="/" className="promo-shop-btn">
                        Back to home
                    </Link>
                </div>
            </div>
        )
    }

    return (
        <div className="row home-page justify-content-center">
            <div className="col-md-8 flat-form-panel p-4">
                <h1 className="text-success">Make payment with M-Pesa</h1>
                <img
                    src={
                        String(singleproduct.product_photo || "").startsWith("http") ||
                        String(singleproduct.product_photo || "").startsWith("images/")
                            ? singleproduct.product_photo
                            : imagepath + singleproduct.product_photo
                    }
                    alt={singleproduct.product_name}
                    className="payment-product-img w-100"
                />
                <h2 className="text-info text-start">{singleproduct.product_name}</h2>
                <p className="text-start text-light">{singleproduct.product_description}</p>
                <b className="text-warning text-start d-block">KSH {singleproduct.product_cost}</b>
                <h2 className="text-warning">{loading}</h2>
                <h2 className="text-success">{success}</h2>
                <h2 className="text-danger">{error}</h2>
                <form action="" onSubmit={handlesubmit}>
                    <input
                        type="number"
                        className="form-control"
                        placeholder="Enter phone 254XXXXXXXXX"
                        onChange={(e) => setPhone(e.target.value)}
                    />
                    <br />
                    <button type="submit" className="btn btn-outline-success w-100">
                        Make payment
                    </button>
                </form>
            </div>
        </div>
    )
}
export default Mpesapayment
