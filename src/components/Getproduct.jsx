import React from "react"
import { Link } from "react-router-dom"
import Carousel from "./Carousel"

const Getproduct = () => {
    const brandPartners = [
        { image: "images/t1.png", name: "Adidas" },
        { image: "images/t2.png", name: "Nike" },
        { image: "images/t3.png", name: "Kappa" },
        { image: "images/t4.png", name: "Ennerre" },
        { image: "images/t5.png", name: "New Balance" },
        { image: "images/t6.png", name: "ABA Sport" },
        { image: "images/t7.png", name: "Reebok" },
        { image: "images/t8.png", name: "ABM" },
        { image: "images/t9.png", name: "Hummel" },
        { image: "images/t10.png", name: "Umbro" },
        { image: "images/t11.png", name: "Puma" },
        { image: "images/t12.png", name: "Castore" },
    ]
    const tickerBrands = [...brandPartners, ...brandPartners]
    const jerseyKits = [
        { image: "images/kit01.avif", alt: "Jersey kit 1" },
        { image: "images/kit02.avif", alt: "Jersey kit 2" },
        { image: "images/kit03.avif", alt: "Jersey kit 3" },
        { image: "images/kit04.avif", alt: "Jersey kit 4" },
    ]

    return (
        <div className="row home-page">
            <Carousel />
            <section className="col-12 brand-ticker-section">
                <h3 className="shop-section-title">Brand Partners</h3>
                <div className="brand-ticker-track">
                    <div className="brand-ticker-content">
                        {tickerBrands.map((brand, index) => (
                            <div className="brand-ticker-item" key={`${brand.image}-${index}`}>
                                <img src={brand.image} alt={brand.name} />
                                <span>{brand.name}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="col-12 ticker-headline-wrap">
                <h1 className="ticker-headline">Crafted For Match Day. Built For Street Style.</h1>
            </section>

            <section className="col-12 partner-banner-wrap">
                <img src="images/sencoo.webp" alt="AKFOOTBALLVAULT featured partner" className="partner-banner-image" />
            </section>

            <section className="col-12 home-overview">
                <h1 className="overview-title">Performance Starts Here</h1>
                <p className="overview-text">
                    From match-day jerseys to elite boots, premium balls, and goalkeeper gloves, shop the football essentials built
                    for speed, control, and confidence. Use the menu or Shop Now to open a category and see every product.
                </p>
            </section>

            <section className="col-12 promo-block jerseys-promo">
                <div className="promo-top-copy text-start">
                    <h1 className="promo-title">Jerseys That Feel Like Match Day</h1>
                    <p className="promo-text">
                        Fresh drops, classics, and retro-inspired kits — built for comfort and made to stand out.
                    </p>
                    <Link to="/jerseys" className="promo-shop-btn">
                        Shop Now
                    </Link>
                </div>
                <div className="row promo-jersey-row">
                    {jerseyKits.map((kit) => (
                        <div className="col-md-3 col-6 mb-3 mb-md-0" key={kit.image}>
                            <div className="main-screen-img-wrap">
                                <img src={kit.image} alt={kit.alt} className="promo-ball-image" />
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="col-12 promo-block boots-promo">
                <div className="promo-top-copy text-start">
                    <h1 className="promo-title">Own The Pitch With Elite Boots</h1>
                    <p className="promo-text">
                        Discover responsive football boots designed for speed, balance, and sharp control on every surface.
                    </p>
                    <Link to="/boots" className="promo-shop-btn">
                        Shop Now
                    </Link>
                </div>
                <div className="row promo-boot-row">
                    <div className="col-md-4 mb-3 mb-md-0">
                        <div className="main-screen-img-wrap">
                            <img src="images/boot001.webp" alt="Football boot collection 1" className="promo-ball-image" />
                        </div>
                    </div>
                    <div className="col-md-4 mb-3 mb-md-0">
                        <div className="main-screen-img-wrap">
                            <img src="images/boot002.webp" alt="Football boot collection 2" className="promo-ball-image" />
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="main-screen-img-wrap">
                            <img src="images/boot03.webp" alt="Football boot collection 3" className="promo-ball-image" />
                        </div>
                    </div>
                </div>
            </section>

            <section className="col-12 promo-block balls-promo">
                <div className="promo-top-copy text-start">
                    <h1 className="promo-title">Play With Match-Level Precision</h1>
                    <p className="promo-text">
                        Explore premium football balls built for clean touch, stable flight, and confidence from training to match day.
                    </p>
                    <Link to="/balls" className="promo-shop-btn">
                        Shop Now
                    </Link>
                </div>
                <div className="row promo-ball-row">
                    <div className="col-md-4 mb-3 mb-md-0">
                        <div className="main-screen-img-wrap">
                            <img src="images/ball001.avif" alt="Football ball collection 1" className="promo-ball-image" />
                        </div>
                    </div>
                    <div className="col-md-4 mb-3 mb-md-0">
                        <div className="main-screen-img-wrap">
                            <img src="images/ball002.avif" alt="Football ball collection 2" className="promo-ball-image" />
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="main-screen-img-wrap">
                            <img src="images/ball003.avif" alt="Football ball collection 3" className="promo-ball-image" />
                        </div>
                    </div>
                </div>
            </section>

            <section className="col-12 promo-block gloves-promo">
                <div className="promo-top-copy text-start">
                    <h1 className="promo-title">Own The Box With Pro Keeper Gloves</h1>
                    <p className="promo-text">
                        Built for grip and quick reaction saves, our goalkeeper gloves help you command every cross and shot.
                    </p>
                    <Link to="/gloves" className="promo-shop-btn">
                        Shop Now
                    </Link>
                </div>
                <div className="main-screen-img-wrap main-screen-img-wrap--wide">
                    <img src="images/glove001.webp" alt="Goalkeeper gloves collection" className="promo-single-image" />
                </div>
            </section>

            <section className="col-12 trust-section">
                <div className="trust-inner">
                    <h2 className="shop-section-title">Why shop with AKFOOTBALLVAULT</h2>
                    <div className="row trust-grid">
                        <div className="col-md-3 col-6 mb-3">
                            <div className="flat-text-block">
                                <h4>Fast Delivery</h4>
                                <p>Quick dispatch and reliable delivery options.</p>
                                <img src="https://img.icons8.com/fluency/96/delivery.png" alt="Delivery" loading="lazy" />
                            </div>
                        </div>
                        <div className="col-md-3 col-6 mb-3">
                            <div className="flat-text-block">
                                <h4>Easy Returns</h4>
                                <p>Simple exchanges and returns for peace of mind.</p>
                                <img src="https://img.icons8.com/fluency/96/return-purchase.png" alt="Returns" loading="lazy" />
                            </div>
                        </div>
                        <div className="col-md-3 col-6 mb-3">
                            <div className="flat-text-block">
                                <h4>Secure Payments</h4>
                                <p>Pay safely with trusted checkout methods.</p>
                                <img src="https://img.icons8.com/fluency/96/bank-card-back-side.png" alt="Secure payments" loading="lazy" />
                            </div>
                        </div>
                        <div className="col-md-3 col-6 mb-3">
                            <div className="flat-text-block">
                                <h4>Premium Quality</h4>
                                <p>Gear selected for comfort, fit, and durability.</p>
                                <img src="https://img.icons8.com/fluency/96/prize.png" alt="Premium quality" loading="lazy" />
                            </div>
                        </div>
                    </div>

                    <div className="newsletter-strip">
                        <div>
                            <h3>Get new drops first</h3>
                            <p>Weekly highlights, restocks, and discounts. No spam.</p>
                        </div>
                        <form className="newsletter-form">
                            <input type="email" placeholder="Enter your email" aria-label="Email address" />
                            <button type="button">Subscribe</button>
                        </form>
                    </div>
                </div>
            </section>
        </div>
    )
}
export default Getproduct
