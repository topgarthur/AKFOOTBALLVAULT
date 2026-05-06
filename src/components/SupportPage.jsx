import React from "react"
import { Link, useParams } from "react-router-dom"

const SupportPage = () => {
    const { topic } = useParams()

    return (
        <div className="row home-page">
            <section className="col-12 support-page-simple">
                <p className="support-back-wrap">
                    <Link to="/">Back to Home</Link>
                </p>

                {topic === "delivery" && (
                    <>
                        <h1 className="overview-title">Delivery Information</h1>
                        <p className="overview-text">
                            Orders are prepared and sent out as soon as we can after you confirm your order.
                        </p>
                        <p className="overview-text">We deliver within Kenya. Delivery time can depend on your area.</p>
                        <p className="overview-text">
                            After dispatch, we contact you by phone or WhatsApp with updates when possible.
                        </p>
                    </>
                )}

                {topic === "returns" && (
                    <>
                        <h1 className="overview-title">Returns and Exchanges</h1>
                        <p className="overview-text">
                            If an item does not fit or you need a change, contact us and we will help you.
                        </p>
                        <p className="overview-text">Items should be in good condition for a return or exchange.</p>
                        <p className="overview-text">Message us on WhatsApp or phone with your order details.</p>
                    </>
                )}

                {topic === "size-guide" && (
                    <>
                        <h1 className="overview-title">Size Guide</h1>
                        <p className="overview-text">Jerseys: for a looser fit, pick one size up. For a tight fit, use your usual size.</p>
                        <p className="overview-text">Boots: if you are between sizes, pick the larger size for comfort.</p>
                        <p className="overview-text">Gloves: a snug fit helps grip. Pick the size that feels secure on your hands.</p>
                    </>
                )}

                {topic !== "delivery" && topic !== "returns" && topic !== "size-guide" && (
                    <>
                        <h1 className="overview-title">Help Center</h1>
                        <p className="overview-text">Payment is done with M-Pesa. Enter your phone number on checkout to pay.</p>
                        <p className="overview-text">Delivery time depends on your location and when we dispatch.</p>
                        <p className="overview-text">For help, contact us on WhatsApp, phone, or email.</p>
                    </>
                )}
            </section>
        </div>
    )
}

export default SupportPage
