import React from "react";
import Travel from "./Travel";

import travelData from "../../data/travel";

function TravelPage() {
  return (
    <div>
      <div className="content">
        <div className="container">
          <div className="row">
            <div className="main col-sm-12">
              <Travel travel={travelData}/>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TravelPage;