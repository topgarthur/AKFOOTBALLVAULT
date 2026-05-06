import React from 'react'

const Carousel = () => {
  return (
        <section className="row hero-carousel-wrap">
            <div className="col-md-12 px-0">
                <div className="carousel slide hero-carousel" id="mycarousel" data-bs-ride="carousel">
                    <div className="carousel-inner">
                        <div className="carousel-item active">
                            <img src="images/carousel001.avif" alt="Jerseys collection" className="d-block w-100 hero-slide-img"/>
                            <div className="hero-overlay">
                                <h2>Elite Jerseys Collection</h2>
                                <p>Match-ready home, away, and retro jersey drops.</p>
                            </div>
                        </div>
                        <div className="carousel-item">
                            <img src="images/carousel002.webp" alt="Football boots" className="d-block w-100 hero-slide-img"/>
                            <div className="hero-overlay">
                                <h2>Match Balls and Keeper Gloves</h2>
                                
                                <p>Lightweight designs engineered for pace and precision.</p>
                            </div>
                        </div>
                        <div className="carousel-item">
                            <img src="images/carousel003.avif" alt="Balls and gloves" className="d-block w-100 hero-slide-img"/>
                            <div className="hero-overlay">
                                <h2>Speed Balls Built For Control</h2>
                                <p>Complete your setup with pro-level finishing gear.</p>
                            </div>
                        </div>
                    </div>
                    <a href="#mycarousel" className="carousel-control-prev" data-bs-slide="prev">
                        <span className="carousel-control-prev-icon bg-danger rounded-circle"></span>
                    </a>
                    <a href="#mycarousel" className="carousel-control-next" data-bs-slide="next">
                        <span className="carousel-control-next-icon bg-danger rounded-circle"></span>
                    </a>
                </div>
            </div>
        </section>
  )
}

export default Carousel