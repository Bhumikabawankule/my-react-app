// function Hero(){
//     return(
//         <section className="hero" id="home">
//             <div className="hero-content">
//                 <p className="tagline">DISCOVER THE WORLD</p>
//                 <h1>
//                     EXPLORE THE WORLD,
//                     <br/>
//                     One Journey At A time.
//                 </h1>
//                 <p>
//                     Discover beautiful places and create
//           unforgettable memories with us.
//                 </p>
//                 <a href="" className="hero-btn">
//                     Explore Destination
//                 </a>
//             </div>
//         </section>

//     );
// }
// export default Hero;



import watch from "../assets/watch-banner.jpg";

function Hero() {
    return (
        <section className="hero" id="home">

            <img src={watch} alt="Watch" className="hero-img" />

            <div className="hero-content">

                <p className="tagline">
                    24 Nov, 2026 · 7 Min Read
                </p>

                <h1>
                    How to Style Titan Watches for Every Dress Code
                </h1>

                <p>
                    Discover beautiful watches for every occasion.
                    Find your perfect style with our latest collection.
                </p>

                <a href="#destination" className="hero-btn">
                    READ MORE
                </a>

            </div>

        </section>
    );
}

export default Hero;
