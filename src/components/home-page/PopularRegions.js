import React from "react";
import { Link } from "react-router-dom";

//define function
function PopularRegions({regions}) {
  return (
    <div>
      <h1 className="section-title">Popular Regions</h1>
      <div id="regions">
        {regions.map((region) => (
          <div className="item" key={region.id}>
            <Link to="/regions">
              <img src={region.image} alt={region.title} />
              <h3>{region.title}</h3>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

//export function
export default PopularRegions;
