import React from "react";

function Dashboard() {
  return (
    <div className="Omadilo">
      <div className="botirjon">
        <div className="nok">
          <h1>Why Choose Blogify?</h1>
        </div>
        <div className="noku">
          <p>
            Built with modern technologies and best practices to provide the
            best blogging <br />
            experience.
          </p>
        </div>
      </div>
      <div className="qodir-quloq">
        <div>
          <img src="/SVG (3).png" alt="" />
          <span>Fast</span>
          <p>
            Lightning-fast performance with modern web technologies for the best
            reading experience.
          </p>
        </div>
        <div>
          <img src="/SVG (4).png" alt="" />
          <span>Secure</span>
          <p>
            Your data is protected with industry- standard security practices
            and encryption.
          </p>
        </div>
        <div>
          <img src="/SVG (5).png" alt="" />
          <span>Easy to Manage</span>
          <p>
            Intuitive admin dashboard makes content management effortless and
            enjoyable.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
