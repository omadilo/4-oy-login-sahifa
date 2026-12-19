import React, { useState } from "react";
import PostDetail from "./PostDetail";

const allPostsData = [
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
  {
    id: 4,
    category: "Technology",
    date: "Nov 12, 2023",
    title: "Building Scalable Applications",
    description:
      "Learn how to architect and build applications that can handle millions of users.",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 5,
    category: "Productivity",
    date: "Nov 10, 2023",
    title: "The Art of Remote Work",
    description:
      "Tips and best practices for thriving in a remote work environment.",
    image:
      "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 6,
    category: "Design",
    date: "Nov 8, 2023",
    title: "Color Theory in Digital Design",
    description:
      "Understanding how color affects user emotion and behavior in digital products.",
    image:
      "https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&w=800&q=80",
  },
];

const categories = ["All", "Technology", "Productivity", "Design"];

function PostCard2({ onBack }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedPost, setSelectedPost] = useState(null);

  const handleSelectPost = (post) => {
    setSelectedPost(post);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (selectedPost) {
    return (
      <PostDetail
        post={selectedPost}
        allPosts={allPostsData}
        onBack={() => {
          setSelectedPost(null);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        onSelectPost={handleSelectPost}
      />
    );
  }

  const filteredPosts = allPostsData.filter((post) => {
    const matchesCategory =
      selectedCategory === "All" || post.category === selectedCategory;
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="explore-posts-page">
      {/* Yuqori gradient banner qismi */}
      <div className="explore-hero">
        <div className="explore-hero-content">
          <h1 className="explore-title">Explore Our Posts</h1>
          <p className="explore-subtitle">
            Discover amazing content from talented writers across various topics
          </p>

          <div className="explore-search-box">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#9ca3af"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <input
              type="text"
              placeholder="Search posts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Filtr tugmalari va 6 ta kartochka */}
      <div className="explore-main-container">
        <div className="explore-filter-bar">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={`filter-tab ${selectedCategory === category ? "active" : ""}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="explore-posts-grid">
          {filteredPosts.map((post) => (
            <article
              key={post.id}
              className="explore-card"
              onClick={() => handleSelectPost(post)}
            >
              <div className="explore-card-img-wrap">
                <img
                  src={post.image}
                  alt={post.title}
                  className="explore-card-img"
                />
                <span className="explore-card-badge">{post.category}</span>
              </div>

              <div className="explore-card-body">
                <div className="explore-card-date">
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

                <h3 className="explore-card-title">{post.title}</h3>
                <p className="explore-card-desc">{post.description}</p>

                <span className="explore-card-readmore">
                  Read more <span>&rsaquo;</span>
                </span>
              </div>
            </article>
          ))}
        </div>

        {onBack && (
          <div className="back-btn-wrapper">
            <button type="button" className="back-home-btn" onClick={onBack}>
              &lsaquo; Back to Home
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default PostCard2;
