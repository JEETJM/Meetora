import Navbar from "../components/layout/Navbar";
import Hero from "../components/Home/Hero";

import { Video, Users, MonitorUp, MessageSquare } from "lucide-react";

function Home() {
  const features = [
    {
      icon: <Video />,
      title: "HD Video Meetings",
      description:
        "Enjoy smooth and clear video conversations with your people.",
    },
    {
      icon: <Users />,
      title: "Group Collaboration",
      description: "Bring your team together in one shared meeting space.",
    },
    {
      icon: <MonitorUp />,
      title: "Screen Sharing",
      description: "Share your screen and explain ideas with ease.",
    },
    {
      icon: <MessageSquare />,
      title: "In-meeting Chat",
      description: "Send messages and share information during meetings.",
    },
  ];

  return (
    <>
      <Navbar />

      <main>
        <Hero />

        <section className="features-section" id="features">
          <div className="section-heading">
            <span className="eyebrow">WHY MEETORA?</span>
            <h2>Everything you need to connect</h2>
            <p>
              Powerful meeting tools designed to make every conversation count.
            </p>
          </div>

          <div className="features-grid">
            {features.map((feature, index) => (
              <article className="feature-card" key={index}>
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="join-section" id="join">
          <div>
            <span className="eyebrow">READY WHEN YOU ARE</span>
            <h2>Your next conversation starts here.</h2>
            <p>Create a meeting or join your team with a meeting link.</p>
          </div>

          <div className="join-actions">
            <a href="/login" className="btn btn-primary">
              <Video size={18} />
              Create a meeting
            </a>

            <a href="/login" className="btn btn-outline">
              Join a meeting
            </a>
          </div>
        </section>
      </main>

      <footer className="footer" id="about">
        <a href="/" className="brand">
          <span className="brand-icon">
            <Video size={20} />
          </span>
          Meetora
        </a>

        <p>Meet smarter. Connect better.</p>

        <span>© {new Date().getFullYear()} Meetora. All rights reserved.</span>
      </footer>
    </>
  );
}

export default Home;
