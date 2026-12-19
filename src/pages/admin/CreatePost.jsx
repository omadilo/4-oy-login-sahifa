import React from "react";

function CreatePost() {
  return (
    <div className="CreatePost">
      <div className="border">
        <div className="nodir">
          <div className="div">
            <h1>
              Create, Read,
              <span>Inspire.</span>
            </h1>
          </div>
          <div className="divv">
            <p>
              Discover stories written by amazing people. Share <br /> your
              knowledge and inspire others with your unique <br /> perspective.
            </p>
          </div>
          <div className="divvv">
            <div>
              <button className="divvvv">Explore Posts</button>
              <img src="/SVG.png" alt="" />
            </div>
            <div>
              <button className="divvvvv">Get Started</button>
            </div>
          </div>
        </div>
        <div className="nodirbek">
          <img src="/Hero illustration.png" alt="" />
        </div>
      </div>
    </div>
  );
}

export default CreatePost;
