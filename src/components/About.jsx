import React from "react"

const About = () => {
    return (
        <div className="row home-page about-page">
            <section className="col-12 about-hero">
                <div className="about-hero-inner">
                    <h1 className="overview-title">About AKFOOTBALLVAULT</h1>
                    <p className="overview-text">
                        AKFOOTBALLVAULT is a football-first store built for players and fans. We curate jerseys, boots, balls, and
                        goalkeeper gloves that look sharp, feel comfortable, and perform on match day.
                    </p>
                </div>
            </section>

            <section className="col-12 about-section">
                <div className="about-inner">
                    <h2 className="shop-section-title">What we sell</h2>
                    <p className="showcase-description">
                        We focus on the essentials — clean kits, reliable boots, match balls, and keeper gloves. You will see the latest
                        drops, timeless classics, and selected retro styles.
                    </p>
                    <div className="row">
                        <div className="col-md-3 col-6 mb-3">
                            <div className="flat-text-block">
                                <h4>Jerseys</h4>
                                <p>Club and national team kits, retro and modern.</p>
                            </div>
                        </div>
                        <div className="col-md-3 col-6 mb-3">
                            <div className="flat-text-block">
                                <h4>Boots</h4>
                                <p>Speed, control and comfort for every surface.</p>
                            </div>
                        </div>
                        <div className="col-md-3 col-6 mb-3">
                            <div className="flat-text-block">
                                <h4>Balls</h4>
                                <p>Training and match balls with stable flight.</p>
                            </div>
                        </div>
                        <div className="col-md-3 col-6 mb-3">
                            <div className="flat-text-block">
                                <h4>Gloves</h4>
                                <p>Grip and protection for confident saves.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="col-12 about-section about-dark">
                <div className="about-inner">
                    <h2 className="shop-section-title">How ordering works</h2>
                    <div className="row">
                        <div className="col-md-4 mb-3">
                            <div className="flat-text-block">
                                <h4>1) Choose your item</h4>
                                <p>Browse a category, open a product, and tap purchase.</p>
                            </div>
                        </div>
                        <div className="col-md-4 mb-3">
                            <div className="flat-text-block">
                                <h4>2) Pay via MPESA</h4>
                                <p>Complete payment using MPESA on checkout.</p>
                            </div>
                        </div>
                        <div className="col-md-4 mb-3">
                            <div className="flat-text-block">
                                <h4>3) Delivery or pickup</h4>
                                <p>We confirm your order and arrange delivery or pickup.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="col-12 about-section">
                <div className="about-inner">
                    <h2 className="shop-section-title">Support</h2>
                    <p className="showcase-description">Need sizing help, order updates, or returns? Contact us any time.</p>
                    <div className="row">
                        <div className="col-md-6 mb-3">
                            <div className="flat-text-block">
                                <h4>Delivery</h4>
                                <p>Fast dispatch with reliable delivery options.</p>
                            </div>
                        </div>
                        <div className="col-md-6 mb-3">
                            <div className="flat-text-block">
                                <h4>Returns</h4>
                                <p>Simple exchanges and returns for peace of mind.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default About
