import "./home.css"

const ArrowRight = ({ size = 20, color = "currentColor", ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <line x1="5" y1="12" x2="19" y2="12"></line>
    <polyline points="12 5 19 12 12 19"></polyline>
  </svg>
);

const Github = ({ size = 20, color = "currentColor", ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.5-1.4 6.5-7.14a5.4 5.4 0 0 0-1.5-3.8 5.3 5.3 0 0 0-.15-3.7s-1.2-.38-3.9 1.4a13.38 13.38 0 0 0-7 0C6.2 2.5 5 2.88 5 2.88a5.3 5.3 0 0 0-.15 3.7 5.4 5.4 0 0 0-1.5 3.8c0 5.72 3.35 6.79 6.5 7.14a4.8 4.8 0 0 0-1 3.02V22" /><path d="M9 20c-5 1.5-5-2.5-7-3" />
  </svg>
);

export default function Home() {
  return (
    <div>
      <main className="hero-wrapper" id="home">
        <div className="hero-container">

          {/* Left Side: Text Details */}
          <div className="hero-text">
            <span className="hero-greeting">Hello World, I'm</span>

            <div>
              <h1 className="hero-title">Tasmeer Zaidi</h1>
            </div>

            <p className="hero-description">
              I'm a Software Engineering student at Sheffield Hallam University, specializing in full-stack web and application development. With expertise ranging from responsive Next.js interfaces to secure C# and .NET backends, I hope to bridge the gap between seamless user experiences and powerful system architecture.
            </p>

            <div className="hero-buttons">
              <a href="./projects" className="btn-primary">
                View My Projects
                <ArrowRight size={18} />
              </a>
            </div>
          </div>

          {/* Right Side: Profile Picture */}
          <div className="hero-image-wrapper">
            <div className="hero-image-container">
              {/* This is the light blue accent shadow behind the image */}
              <div className="hero-image-bg"></div>

              {/* Replace the src below with your actual image path (e.g., '/profile.jpg') */}
              <img
                src="\portfolio_pic_3.webp"
                alt="Alex Developer - Portrait"
                className="hero-image"
              />
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};
