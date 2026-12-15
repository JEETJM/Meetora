import {
  Video,
  ArrowRight,
  ShieldCheck,
  MonitorUp,
  Users,
  Link as LinkIcon,
  Mic,
  Camera,
  PhoneOff,
} from "lucide-react";

import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <div className="hero-badge">
          <span className="status-dot"></span>
          Simple. Secure. Seamless.
        </div>

        <h1>
          Meetings made
          <span> simple and human.</span>
        </h1>

        <p className="hero-description">
          Connect with your team, friends, and colleagues through crystal-clear
          video meetings. Meetora brings everyone together, wherever they are.
        </p>

        <div className="hero-actions">
          <Link to="/dashboard" className="btn btn-primary">
            <Video size={19} />
            Start a meeting
            <ArrowRight size={17} />
          </Link>

          <a href="#features" className="btn btn-outline">
            Explore features
          </a>
        </div>

        <div className="hero-trust">
          <div>
            <ShieldCheck size={17} />
            Secure meetings
          </div>

          <div>
            <MonitorUp size={17} />
            Screen sharing
          </div>

          <div>
            <Users size={17} />
            Team collaboration
          </div>
        </div>
      </div>

      <div className="hero-visual">
        <div className="visual-glow"></div>

        <div className="meeting-window">
          <div className="meeting-topbar">
            <div className="window-dots">
              <span></span>
              <span></span>
              <span></span>
            </div>

            <span>Meetora Meeting</span>

            <span className="live-label">LIVE</span>
          </div>

          <div className="video-grid">
            <div className="video-card video-one">
              <div className="avatar avatar-one">JD</div>
              <span>John Davis</span>
            </div>

            <div className="video-card video-two">
              <div className="avatar avatar-two">SM</div>
              <span>Sarah Miller</span>
            </div>

            <div className="video-card video-three">
              <div className="avatar avatar-three">AR</div>
              <span>Alex Ross</span>
            </div>

            <div className="video-card video-four">
              <div className="avatar avatar-four">+5</div>
              <span>5 others</span>
            </div>
          </div>

          <div className="meeting-toolbar">
            <span className="toolbar-icon">
              <Mic size={16} />
            </span>

            <span className="toolbar-icon">
              <Camera size={16} />
            </span>

            <span className="toolbar-icon">
              <MonitorUp size={16} />
            </span>

            <span className="toolbar-icon toolbar-end">
              <PhoneOff size={16} />
            </span>
          </div>
        </div>

        <div className="floating-card">
          <div className="floating-icon">
            <LinkIcon size={19} />
          </div>

          <div>
            <strong>One click to connect</strong>
            <p>Meet from anywhere</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
