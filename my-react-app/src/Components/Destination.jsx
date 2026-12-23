import { useState } from "react";
import bali from "../assets/pexels-sergio-monsalve-2155362348-34356770.jpg";

import paris from "../assets/pexels-solce-34773158.jpg";

import switzerland from "../assets/pexels-christopher-politano-978995-17804518.jpg";

import vietnam from "../assets/andreea-popa-PknaOrb1lVo-unsplash.jpg";

const places = [
  {
    name: "Bali, Indonesia",
    image: bali,
    price: "100000 Rs"
  },
  {
    name: "Paris, France",
    image: paris,
    price: "200000 Rs"
  },
  {
    name: "Switzerland",
    image: switzerland,
    price: "250000 Rs"
  },
  {
    name: "Vietnam",
    image: vietnam,
    price: "100000 Rs"
  }
];

function Destination(){
    return(
        <section className="destination" id="destination">
            <p className="tagline">TOP DESTINATION</p>
            <h2>Explore Popular Places</h2>

            <div className="destination-container">
                {places.map((place)=>( 
                    <div className="destination-card" key={place.name}>
                        <img src={place.image} alt={place.name}/>
                        <div className="card-info">
                            <h3>{place.name}</h3>
                            <p>Starting from {place.price}</p>
                            <a href="">Explore</a>
                        </div>
                        <Link to={`/destination/${encodeURIComponent(place.name)}`}>
                            <button>View Details</button>
                        </Link>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Destination;