import React from "react";
import { useNavigate } from "react-router-dom";

const latestPostsData = [
  {
    id: 1,
    category: "Technology",
    date: "Nov 20, 2023",
    title: "The Future of Web Development",
    description:
      "Exploring the latest trends and technologies shaping the future of web development in 2024.",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    category: "Productivity",
    date: "Nov 18, 2023",
    title: "Mastering Productivity",
    description:
      "Proven strategies and tools to boost your productivity and achieve your goals faster.",
    image:
      "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    category: "Design",
    date: "Nov 15, 2023",
    title: "Design Principles That Matter",
    description:
      "Essential design principles every creator should know to build stunning user experiences.",
    image:
      "https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&w=800&q=80",
  },
];

function PostCard() {
  const navigate = useNavigate();

  const goToPostCard2 = () => {
    navigate("/explore-posts");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section className="latest-posts-section">
      <div className="latest-posts-container">
        <div className="latest-posts-header">
          <div>
            <h2 className="latest-posts-title">Latest Posts</h2>
            <p className="latest-posts-subtitle">
              Check out our most recent articles
            </p>
          </div>
          <button
            type="button"
            className="view-all-btn"
            onClick={goToPostCard2}
          >
            View All <span>&rsaquo;</span>
          </button>
        </div>

        <div className="latest-posts-grid">
          {latestPostsData.map((post) => (
            <article
              key={post.id}
              className="post-card"
              onClick={goToPostCard2}
            >
              <div className="post-card-image-wrapper">
                <img
                  src={post.image}
                  alt={post.title}
                  className="post-card-image"
                />
                <span className="post-card-badge">{post.category}</span>
              </div>

              <div className="post-card-content">
                <div className="post-card-date">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <rect
                      x="3"
                      y="4"
                      width="18"
                      height="18"
                      rx="2"
                      ry="2"
                    ></rect>
                    <line x1="16" y1="2" x2="16" y2="6"></line>
                    <line x1="8" y1="2" x2="8" y2="6"></line>
                    <line x1="3" y1="10" x2="21" y2="10"></line>
                  </svg>
                  <span>{post.date}</span>
                </div>

                <h3 className="post-card-title">{post.title}</h3>
                <p className="post-card-desc">{post.description}</p>

                <span className="post-card-readmore">
                  Read more <span>&rsaquo;</span>
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default PostCard;
