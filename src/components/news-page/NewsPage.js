import React from "react";
import News from "./News";

import newsData from "../../data/news";

//define news page compo
function NewsPage() {
    return (
      <div className="content">
        <div className="container">
          <div className="row">
            <div className="main col-sm-12">
              <h1 className="section-title">Latest News</h1>
              <News news={newsData}/>
            </div>
          </div>
        </div>
      </div>
    );
};

//export function
export default NewsPage;