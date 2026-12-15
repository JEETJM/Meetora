import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Video,
  Users,
  Plus,
  LogOut,
  User,
  Copy,
  Clock,
  RefreshCw,
  ArrowRight,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import api from "../services/api";

function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [meetings, setMeetings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState("");

  const [meetingTitle, setMeetingTitle] = useState("");
  const [joinCode, setJoinCode] = useState("");
  const [createdMeeting, setCreatedMeeting] = useState(null);

  // Fetch user's meetings
  const fetchMeetings = async () => {
    try {
      setError("");

      const response = await api.get("/meetings/my");

      if (response.data.success) {
        setMeetings(response.data.meetings);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load your meetings.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMeetings();
  }, []);

  // Create a new meeting
  const handleCreateMeeting = async (e) => {
    e.preventDefault();

    try {
      setCreating(true);
      setError("");
      setCreatedMeeting(null);

      const response = await api.post("/meetings", {
        title: meetingTitle.trim() || "Instant Meeting",
      });

      if (response.data.success) {
        setCreatedMeeting(response.data.meeting);
        setMeetingTitle("");

        await fetchMeetings();
      }
    } catch (err) {
      setError(err.response?.data?.message || "Unable to create meeting.");
    } finally {
      setCreating(false);
    }
  };

  // Join a meeting using its code
  const handleJoinMeeting = (e) => {
    e.preventDefault();

    const code = joinCode.trim().toUpperCase();

    if (!code) {
      setError("Please enter a meeting code.");
      return;
    }

    setError("");
    navigate(`/meeting/${encodeURIComponent(code)}`);
  };

  // Join a meeting from meeting history
  const handleJoinExistingMeeting = (code) => {
    navigate(`/meeting/${encodeURIComponent(code)}`);
  };

  // Copy meeting code
  const handleCopyCode = async (code) => {
    try {
      await navigator.clipboard.writeText(code);
      alert("Meeting code copied!");
    } catch {
      alert("Unable to copy meeting code.");
    }
  };

  // Logout
  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  // Get readable meeting status
  const getMeetingStatus = (status) => {
    if (status === "live") return "Live";
    if (status === "ended") return "Ended";
    return "Created";
  };

  return (
    <div className="dashboard-page">
      {/* Navbar */}
      {/* <header className="dashboard-navbar">
        <div className="brand">
          <span className="brand-icon">
            <Video size={23} />
          </span>
          <span>Meetora</span>
        </div>

        <button className="dashboard-logout" onClick={handleLogout}>
          <LogOut size={17} />
          Logout
        </button>
      </header> */}

      <main className="dashboard-content">
        {/* Welcome Section */}
        <div className="dashboard-welcome">
          <div>
            <p className="dashboard-label">YOUR WORKSPACE</p>
            <h1>Welcome, {user?.name || "User"}!</h1>
            <p>Manage your meetings and connect with your team.</p>
          </div>

          <div className="dashboard-user-icon">
            <User size={30} />
          </div>
        </div>

        {/* Error Message */}
        {error && <div className="auth-error">{error}</div>}

        {/* Create Meeting */}
        <section className="dashboard-action-card">
          <div className="dashboard-action-icon">
            <Plus size={24} />
          </div>

          <h3>Create a New Meeting</h3>
          <p>Give your meeting a name and create a unique meeting room.</p>

          <form className="create-meeting-form" onSubmit={handleCreateMeeting}>
            <input
              type="text"
              placeholder="Meeting title (optional)"
              value={meetingTitle}
              onChange={(e) => setMeetingTitle(e.target.value)}
              maxLength={100}
            />

            <button
              type="submit"
              className="btn btn-primary"
              disabled={creating}
            >
              <Video size={17} />
              {creating ? "Creating..." : "Create Meeting"}
            </button>
          </form>
        </section>

        {/* Newly Created Meeting */}
        {createdMeeting && (
          <section className="created-meeting-card">
            <h3>Meeting created successfully!</h3>

            <p>
              <strong>Title:</strong> {createdMeeting.title}
            </p>

            <p>
              <strong>Meeting code:</strong> {createdMeeting.meetingCode}
            </p>

            <div className="meeting-created-actions">
              <button
                className="btn btn-outline"
                onClick={() => handleCopyCode(createdMeeting.meetingCode)}
              >
                <Copy size={17} />
                Copy Code
              </button>

              <button
                className="btn btn-primary"
                onClick={() =>
                  handleJoinExistingMeeting(createdMeeting.meetingCode)
                }
              >
                <Video size={17} />
                Join Now
              </button>
            </div>

            <p className="meeting-note">
              Share this meeting code with participants so they can join.
            </p>
          </section>
        )}

        {/* Join Meeting */}
        <section className="dashboard-action-card join-meeting-section">
          <div className="dashboard-action-icon">
            <Users size={24} />
          </div>

          <h3>Join an Existing Meeting</h3>
          <p>Enter the meeting code shared by your host.</p>

          <form className="create-meeting-form" onSubmit={handleJoinMeeting}>
            <input
              type="text"
              placeholder="Enter meeting code"
              value={joinCode}
              onChange={(e) => setJoinCode(e.target.value)}
              required
            />

            <button type="submit" className="btn btn-primary">
              <ArrowRight size={17} />
              Join Meeting
            </button>
          </form>
        </section>

        {/* Account Information */}
        <section className="dashboard-user-card">
          <h3>Account Information</h3>

          <p>
            <strong>Name:</strong> {user?.name}
          </p>

          <p>
            <strong>Email:</strong> {user?.email}
          </p>
        </section>

        {/* Meeting History */}
        <section className="meeting-history">
          <div className="meeting-history-heading">
            <div>
              <h2>My Meetings</h2>
              <p>Your previously created meetings.</p>
            </div>

            <button
              className="refresh-button"
              onClick={fetchMeetings}
              disabled={loading}
              aria-label="Refresh meetings"
            >
              <RefreshCw size={17} />
            </button>
          </div>

          {loading ?
            <p className="meeting-empty">Loading meetings...</p>
          : meetings.length === 0 ?
            <div className="meeting-empty">
              <Video size={30} />
              <h3>No meetings yet</h3>
              <p>Create your first meeting to get started.</p>
            </div>
          : <div className="meeting-list">
              {meetings.map((meeting) => (
                <div className="meeting-list-card" key={meeting._id}>
                  <div className="meeting-list-icon">
                    <Video size={21} />
                  </div>

                  <div className="meeting-list-info">
                    <h3>{meeting.title}</h3>

                    <span
                      className={`meeting-status status-${meeting.status || "created"}`}
                    >
                      {getMeetingStatus(meeting.status)}
                    </span>

                    <p>
                      <Clock size={14} />
                      {new Date(meeting.createdAt).toLocaleString()}
                    </p>

                    <span>Code: {meeting.meetingCode}</span>
                  </div>

                  <div className="meeting-card-actions">
                    <button
                      className="btn btn-primary meeting-join-button"
                      disabled={meeting.status === "ended"}
                      onClick={() =>
                        handleJoinExistingMeeting(meeting.meetingCode)
                      }
                    >
                      {meeting.status === "ended" ? "Ended" : "Join"}
                    </button>

                    <button
                      className="copy-meeting-button"
                      onClick={() => handleCopyCode(meeting.meetingCode)}
                      aria-label="Copy meeting code"
                    >
                      <Copy size={17} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          }
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
