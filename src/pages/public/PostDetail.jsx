import React from "react";
import { useNavigate } from "react-router-dom";

const fallbackPosts = [
  {
    id: 1,
    category: "Technology",
    date: "Nov 20, 2023",
    author: "John Doe",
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
    author: "John Doe",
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
    author: "John Doe",
    title: "Design Principles That Matter",
    description:
      "Essential design principles every creator should know to build stunning user experiences.",
    image:
      "https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&w=800&q=80",
  },
];

function PostDetail({ post, allPosts = fallbackPosts, onBack, onSelectPost }) {
  const navigate = useNavigate();

  const currentPost = post || fallbackPosts[0];
  const listForRelated = allPosts.length > 0 ? allPosts : fallbackPosts;
  const relatedPosts = listForRelated
    .filter((item) => item.id !== currentPost.id)
    .slice(0, 2);

  const handleBackClick = () => {
    if (onBack) {
      onBack();
    } else {
      navigate("/explore-posts");
    }
  };

  const handleRelatedClick = (item) => {
    if (onSelectPost) {
      onSelectPost(item);
    }
  };

  const sections = currentPost.sections || [
    {
      heading: "Modern Frameworks and Tools",
      text: "The rise of modern frameworks like React, Vue, and Svelte has revolutionized how developers approach building user interfaces. These tools provide powerful abstractions that make it easier to create complex, interactive applications while maintaining clean and maintainable code.",
    },
    {
      heading: "Performance and User Experience",
      text: "Web performance has become more critical than ever. Users expect lightning-fast load times and smooth interactions. Modern web development focuses heavily on optimizing performance through techniques like code splitting, lazy loading, and efficient caching strategies.",
    },
    {
      heading: "The Rise of AI Integration",
      text: "Artificial intelligence is becoming increasingly integrated into web applications, from chatbots and recommendation systems to advanced analytics and personalization features. This trend is only expected to grow as AI technologies become more accessible.",
    },
    {
      heading: "Web3 and Decentralization",
      text: "The concept of Web3 and decentralized applications is gaining traction. Blockchain technology is being explored for various use cases beyond cryptocurrency, including identity management, content distribution, and more.",
    },
    {
      heading: "Conclusion",
      text: "The future of web development is bright and full of possibilities. By staying up-to-date with the latest technologies and best practices, developers can create amazing experiences that push the boundaries of what's possible on the web.",
    },
  ];

  return (
    <section className="post-detail-page">
      <div className="post-detail-container">
        <button
          type="button"
          className="back-to-posts-btn"
          onClick={handleBackClick}
        >
          &larr; Back to Posts
        </button>

        <span className="post-detail-badge">{currentPost.category}</span>

        <h1 className="post-detail-title">{currentPost.title}</h1>

        <div className="post-detail-meta">
          <span className="post-detail-author">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
              <circle cx="12" cy="7" r="4"></circle>
            </svg>
            {currentPost.author || "John Doe"}
          </span>

          <span className="post-detail-date">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="8" y1="2" x2="8" y2="6"></line>
              <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
            {currentPost.date}
          </span>
        </div>

        <div className="post-detail-cover-wrap">
          <img
            src={currentPost.image}
            alt={currentPost.title}
            className="post-detail-cover"
          />
        </div>

        <p className="post-detail-lead">{currentPost.description}</p>

        <div className="post-detail-body">
          {sections.map((sec, idx) => (
            <div key={idx} className="post-detail-section">
              <h2>{sec.heading}</h2>
              <p>{sec.text}</p>
            </div>
          ))}
        </div>

        {relatedPosts.length > 0 && (
          <div className="related-posts-block">
            <h3 className="related-posts-heading">Related Posts</h3>
            <div className="related-posts-grid">
              {relatedPosts.map((rel) => (
                <article
                  key={rel.id}
                  className="related-card"
                  onClick={() => handleRelatedClick(rel)}
                >
                  <div className="related-card-img-wrap">
                    <img
                      src={rel.image}
                      alt={rel.title}
                      className="related-card-img"
                    />
                    <span className="related-card-badge">{rel.category}</span>
                  </div>
                  <div className="related-card-body">
                    <div className="related-card-date">{rel.date}</div>
                    <h4 className="related-card-title">{rel.title}</h4>
                    <p className="related-card-desc">{rel.description}</p>
                    <span className="related-card-link">Read more &rarr;</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default PostDetail;
