import React from "react"
import { Link } from "react-router-dom"

const Footer = () => {
    return (
        <footer className="vault-footer">
            <div className="container-fluid">
                <div className="row">
                    <div className="col-md-4 footer-block">
                        <div className="footer-brand">
                            <span className="brand-logo" aria-hidden="true">
                                AK
                            </span>
                            <div>
                                <h4>AKFOOTBALLVAULT</h4>
                                <p>Your home for quality football jerseys, boots, balls, and goalkeeper gloves.</p>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-2 footer-block">
                        <h5>Shop</h5>
                        <Link to="/jerseys">Jerseys</Link>
                        <Link to="/boots">Boots</Link>
                        <Link to="/balls">Balls</Link>
                        <Link to="/gloves">Gloves</Link>
                    </div>

                    <div className="col-md-3 footer-block">
                        <h5>Support</h5>
                        <Link to="/support/delivery">Delivery Info</Link>
                        <Link to="/support/returns">Returns</Link>
                        <Link to="/support/size-guide">Size Guide</Link>
                        <Link to="/support/help-center">Help Center</Link>
                    </div>

                    <div className="col-md-3 footer-block">
                        <h5>Follow Us!</h5>
                        <div className="footer-social-icons">
                            <a href="https://facebook.com" target="_blank" rel="noreferrer">
                                <img src="/images/fb.png" alt="Facebook" className="footer-social-icon-image" />
                            </a>
                            <a href="https://tiktok.com" target="_blank" rel="noreferrer">
                                <img
                                    src="https://cdn-icons-png.flaticon.com/512/3046/3046121.png"
                                    alt="TikTok"
                                    className="footer-social-icon-image"
                                />
                            </a>
                            <a href="https://instagram.com" target="_blank" rel="noreferrer">
                                <img src="/images/in.png" alt="Instagram" className="footer-social-icon-image" />
                            </a>
                            <a href="https://youtube.com" target="_blank" rel="noreferrer">
                                <img
                                    src="https://cdn-icons-png.flaticon.com/512/1384/1384060.png"
                                    alt="YouTube"
                                    className="footer-social-icon-image"
                                />
                            </a>
                        </div>
                    </div>
                </div>

                {/* EXTRA SECTION */}
                <div className="row footer-extras">

                    {/* LOCATION  */}
                    <div className="col-md-6 footer-block ">
                        <h5>Location</h5>
                        <p className="footer-muted">Nairobi, Kenya</p>
                        <p className="footer-muted">CBD Area</p>
                    </div>

                    {/* CONTACT */}
                    <div className="col-md-6 footer-block">
                        <h5>Contact</h5>
                        <p className="footer-muted">Email: support@akfootballvault.com</p>
                        <p className="footer-muted">WhatsApp/Phone: +254 704119357</p>
                    </div>

                    <div className="col-md-6 footer-block">
                        <h5>Payment Method</h5>
                        <div className="payment-badges">
                            <span>MPESA</span>
                        </div>
                    </div>

                </div>

                <div className="footer-bottom">
                    <span>© 2026 AKFOOTBALLVAULT. All rights reserved.</span>
                </div>
            </div>
        </footer>
    )
}

export default Footer