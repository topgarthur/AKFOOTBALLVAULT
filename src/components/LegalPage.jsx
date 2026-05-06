import React from "react"
import { Link, useParams } from "react-router-dom"

const LegalPage = () => {
    const { docType } = useParams()
    const isTerms = docType === "terms"

    return (
        <div className="row home-page">
            <section className="col-12 support-page-simple">
                <p className="support-back-wrap">
                    <Link to="/signup">Back to Sign up</Link>
                </p>

                {isTerms ? (
                    <>
                        <h1 className="overview-title">Terms & Conditions</h1>
                        <p className="overview-text">
                            By using AKFOOTBALLVAULT, you agree to provide accurate account and delivery details for your orders.
                        </p>
                        <p className="overview-text">
                            Product availability, pricing, and delivery timelines can change, but we will always communicate updates.
                        </p>
                        <p className="overview-text">
                            Returns and exchanges are handled according to our support policy after you contact us with order details.
                        </p>
                    </>
                ) : (
                    <>
                        <h1 className="overview-title">Privacy Policy</h1>
                        <p className="overview-text">
                            We collect your account and contact details to process orders, deliveries, and customer support requests.
                        </p>
                        <p className="overview-text">
                            Your personal data is used only for store operations and service communication.
                        </p>
                        <p className="overview-text">
                            If you need help with your data, contact us by email or phone and we will assist you.
                        </p>
                    </>
                )}
            </section>
        </div>
    )
}

export default LegalPage
