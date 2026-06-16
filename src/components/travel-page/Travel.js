import React from "react";

function Travel({travel}) {
  return (
    <div id="blog-listing" className="list-style clearfix">
      <div className="row">
        {travel.map((item) => (
          <div className="item col-md-6" key={item.id}>
            <div className="image">
              <img src={item.image} alt={item.title} />
            </div>
            <div className="tag">
              <i className="fa fa-file-text"></i>
            </div>
            <div className="info-blog">
              <ul className="top-info">
                <li>
                  <i className="fa fa-calendar"></i> {item.date}
                </li>
                <li>
                  <i className="fa fa-tags"></i> Travel, Tips, Guide
                </li>
              </ul>
              <h3>
                <a href={item.id}>{item.title}</a>
              </h3>
              <p>{item.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Travel;