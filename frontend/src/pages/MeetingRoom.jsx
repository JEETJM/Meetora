import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  LiveKitRoom,
  VideoConference,
  RoomAudioRenderer,
} from "@livekit/components-react";

import "@livekit/components-styles";

import api from "../services/api";

function MeetingRoom() {
  const { meetingCode } = useParams();
  const navigate = useNavigate();

  const [connection, setConnection] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    const connectToMeeting = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.post(`/livekit/${meetingCode}/token`);

        if (!response.data.success) {
          throw new Error("Unable to join this meeting.");
        }

        if (!cancelled) {
          setConnection({
            token: response.data.token,
            serverUrl: response.data.serverUrl,
            meeting: response.data.meeting,
          });
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err.response?.data?.message ||
              err.message ||
              "Unable to connect to the meeting.",
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    connectToMeeting();

    return () => {
      cancelled = true;
    };
  }, [meetingCode]);

  const handleDisconnected = () => {
    navigate("/dashboard");
  };

  if (loading) {
    return (
      <div className="meeting-loading">
        <div className="meeting-loader"></div>
        <h2>Connecting to Meetora...</h2>
        <p>Preparing your meeting room.</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="meeting-error-page">
        <h2>Unable to join meeting</h2>
        <p>{error}</p>

        <button
          className="btn btn-primary"
          onClick={() => navigate("/dashboard")}
        >
          Back to Dashboard
        </button>
      </div>
    );
  }

  if (!connection) {
    return null;
  }

  return (
    <div className="meeting-room-page">
      <div className="meeting-room-header">
        <h2>
          Meetora
          <span> / {connection.meeting.title}</span>
        </h2>

        <p>Meeting Code: {connection.meeting.meetingCode}</p>
      </div>

      <LiveKitRoom
        video={true}
        audio={true}
        token={connection.token}
        serverUrl={connection.serverUrl}
        connect={true}
        onDisconnected={handleDisconnected}
        options={{
          adaptiveStream: true,
          dynacast: true,
        }}
        className="livekit-room"
      >
        <VideoConference />
        <RoomAudioRenderer />
      </LiveKitRoom>
    </div>
  );
}

export default MeetingRoom;
