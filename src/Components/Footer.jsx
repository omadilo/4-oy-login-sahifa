import React from "react";

function Footer() {
  return (
    <div>
      {" "}
      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-top">
            <div className="column">
              <div className="tir">
                <img className="imgg" src="/SVG.png" alt="Blogify logo" />
                <span className="spann">Blogify</span>
              </div>
              <div className="plar">
                <p>
                  Create, read, and inspire. Discover amazing stories written by
                  talented creators from around the world.
                </p>
              </div>
            </div>

            <div className="footer-col-links">
              <div className="qodirr">
                <span>Quick Links</span>
              </div>
              <div className="qodir">
                <p>Home</p>
                <p>Posts</p>
                <p>Login</p>
              </div>
            </div>

            <div className="mol">
              <span className="pop">Connect</span>
              <div className="icons">
                <img className="lll" src="/Link - Twitter.png" alt="Twitter" />
                <img
                  className="lll"
                  src="/Link - LinkedIn.png"
                  alt="LinkedIn"
                />
                <img className="lll" src="/Link - GitHub.png" alt="GitHub" />
              </div>
            </div>
          </div>

          <hr className="footer-line" />

          <div className="vohob">
            <p>© 2025 Blogify. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Footer;
