import React from "react";
import Slider from "./Slider";
import SearchBar from "./SearchBar";
import FeaturedProperties from "./FeaturedProperties";
import PopularRegions from "./PopularRegions";
import RecentArticles from "./RecentArticles";
import SideBar from "./SideBar";

import propertiesData from "../../data/properties";
import popularRegionsData from "../../data/popularRegions";
import articlesData from "../../data/articles";

//define home page compo
function HomePage() {
    return(
        <div>
          <Slider />
          <SearchBar />
          <div className="content">
           <div className="container">
            <div className="row">
              <div className="main col-sm-8">
                <FeaturedProperties properties={propertiesData}/>
                <PopularRegions regions={popularRegionsData}/>
                <RecentArticles articles={articlesData}/>
              </div>
              <div className="sidebar col-sm-4">
                <SideBar />
              </div>
            </div>
           </div>
          </div>
        </div>
    );
};

//export function
export default HomePage;