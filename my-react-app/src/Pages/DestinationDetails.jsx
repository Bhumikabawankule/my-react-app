
import { useParams } from "react-router-dom";

function DestinationDetails() {

  const { name } = useParams();

  return (
    <div className="destination-details">

      <h1>{name}</h1>

      <p>
        Explore this beautiful destination
        and discover amazing places.
      </p>

      <h2>About this Destination</h2>

      <p>
        Enjoy beautiful views, explore famous
        attractions and create unforgettable memories.
      </p>

      <h2>Popular Attractions</h2>
      <ul>
        <li>Beautiful Beaches</li>
        <li>Famous Tourist Places</li>
        <li>Local Markets</li>
      </ul>

      <h2>Starting Price: ₹1,00,000</h2>

      <button>Book Your Trip</button>

    </div>
  );
}

export default DestinationDetails;
