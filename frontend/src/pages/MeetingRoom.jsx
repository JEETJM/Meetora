import { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  LiveKitRoom,
  VideoConference,
  RoomAudioRenderer,
  useRoomContext,
  useParticipants,
} from "@livekit/components-react";

import {
  Users,
  ShieldCheck,
  UserX,
  PhoneOff,
  Clock,
  CheckCircle2,
  XCircle,
  RefreshCw,
  LogIn,
} from "lucide-react";

import "@livekit/components-styles";
import api from "../services/api";

// ==========================================
// HOST CONTROLS
// ==========================================

function HostControls({ meetingCode, hostId, onMeetingEnded }) {
  const room = useRoomContext();
  const participants = useParticipants();

  const [processing, setProcessing] = useState(false);
  const [message, setMessage] = useState("");
  const [requests, setRequests] = useState([]);

  const isHost =
    Boolean(hostId) && room.localParticipant.identity === String(hostId);

  // Fetch pending join requests
  const fetchRequests = useCallback(async () => {
    try {
      const response = await api.get(`/livekit/${meetingCode}/requests`);

      setRequests(response.data.requests || []);
    } catch (error) {
      console.error(
        "Fetch join requests error:",
        error.response?.data?.message || error.message,
      );
    }
  }, [meetingCode]);

  useEffect(() => {
    if (!isHost) return;

    fetchRequests();

    const interval = setInterval(fetchRequests, 3000);

    return () => clearInterval(interval);
  }, [isHost, fetchRequests]);

  // Approve or reject a participant
  const handleRequestAction = async (requestId, action) => {
    try {
      setProcessing(true);
      setMessage("");

      await api.patch(`/livekit/${meetingCode}/requests/${requestId}`, {
        action,
      });

      setMessage(
        action === "approved" ?
          "Participant approved successfully."
        : "Participant request rejected.",
      );

      await fetchRequests();
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to process join request.",
      );
    } finally {
      setProcessing(false);
    }
  };

  // Remove participant
  const handleRemove = async (identity) => {
    if (!window.confirm("Remove this participant?")) return;

    try {
      setProcessing(true);
      setMessage("");

      await api.delete(
        `/livekit/${meetingCode}/participants/${encodeURIComponent(identity)}`,
      );

      setMessage("Participant removed successfully.");
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to remove participant.",
      );
    } finally {
      setProcessing(false);
    }
  };

  // End meeting
  const handleEndMeeting = async () => {
    if (
      !window.confirm("Are you sure you want to end this meeting for everyone?")
    ) {
      return;
    }

    try {
      setProcessing(true);
      setMessage("");

      await api.post(`/livekit/${meetingCode}/end`);

      onMeetingEnded();
    } catch (error) {
      setMessage(error.response?.data?.message || "Unable to end meeting.");

      setProcessing(false);
    }
  };

  if (!isHost) return null;

  return (
    <div className="host-controls">
      <div className="host-controls-heading">
        <ShieldCheck size={19} />

        <div>
          <h3>Host Controls</h3>
          <p>Manage your meeting participants</p>
        </div>
      </div>

      {/* WAITING ROOM REQUESTS */}

      <div className="waiting-requests-section">
        <h4>
          <Clock size={17} />
          Waiting Room ({requests.length})
        </h4>

        {requests.length === 0 ?
          <p className="waiting-empty">No pending join requests.</p>
        : requests.map((request) => (
            <div className="waiting-request-item" key={request._id}>
              <div className="waiting-request-user">
                <strong>{request.user?.name || "Unknown User"}</strong>

                <span>{request.user?.email || ""}</span>
              </div>

              <div className="waiting-request-actions">
                <button
                  type="button"
                  className="waiting-approve-button"
                  disabled={processing}
                  onClick={() => handleRequestAction(request._id, "approved")}
                >
                  <CheckCircle2 size={15} />
                  Approve
                </button>

                <button
                  type="button"
                  className="waiting-reject-button"
                  disabled={processing}
                  onClick={() => handleRequestAction(request._id, "rejected")}
                >
                  <XCircle size={15} />
                  Reject
                </button>
              </div>
            </div>
          ))
        }
      </div>

      {/* CURRENT PARTICIPANTS */}

      <div className="host-participant-list">
        <h4>
          <Users size={16} />
          Participants ({participants.length})
        </h4>

        {participants.map((participant) => {
          const identity = participant.identity;

          const isSelf = identity === room.localParticipant.identity;

          return (
            <div className="host-participant" key={identity}>
              <span>{participant.name || identity}</span>

              {isSelf ?
                <span className="host-label">Host (You)</span>
              : <button
                  type="button"
                  className="host-remove-button"
                  disabled={processing}
                  onClick={() => handleRemove(identity)}
                >
                  <UserX size={15} />
                  Remove
                </button>
              }
            </div>
          );
        })}
      </div>

      {message && <p className="host-control-message">{message}</p>}

      <button
        type="button"
        className="host-end-button"
        disabled={processing}
        onClick={handleEndMeeting}
      >
        <PhoneOff size={17} />

        {processing ? "Processing..." : "End Meeting for Everyone"}
      </button>
    </div>
  );
}

// ==========================================
// WAITING ROOM
// ==========================================

function WaitingRoom({ meetingCode, status, onRequestJoin }) {
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  const handleJoinRequest = async () => {
    try {
      setSubmitting(true);
      setMessage("");

      const response = await api.post(`/livekit/${meetingCode}/request`);

      if (response.data.status === "approved") {
        onRequestJoin("approved");
      } else {
        onRequestJoin("pending");
      }
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to send join request.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="waiting-room-page">
      <div className="waiting-room-card">
        <div className="waiting-room-icon">
          {status === "rejected" ?
            <XCircle size={38} />
          : status === "pending" ?
            <Clock size={38} />
          : <ShieldCheck size={38} />}
        </div>

        <h2>
          {status === "pending" ?
            "Waiting for Host Approval"
          : status === "rejected" ?
            "Join Request Rejected"
          : "Meeting Waiting Room"}
        </h2>

        <p>
          {status === "pending" ?
            "Your request has been sent. Please wait while the host reviews your request."
          : status === "rejected" ?
            "The host rejected your previous request. You can send another request."
          : "You need permission from the host before entering this meeting."}
        </p>

        <div className="waiting-room-code">
          Meeting Code: <strong>{meetingCode}</strong>
        </div>

        {status === "pending" ?
          <div className="waiting-status">
            <RefreshCw size={17} className="waiting-spin" />
            Checking approval status...
          </div>
        : <button
            type="button"
            className="waiting-join-button"
            disabled={submitting}
            onClick={handleJoinRequest}
          >
            <LogIn size={17} />

            {submitting ?
              "Sending Request..."
            : status === "rejected" ?
              "Request Again"
            : "Request to Join"}
          </button>
        }

        {message && <p className="waiting-error">{message}</p>}
      </div>
    </div>
  );
}

// ==========================================
// MAIN MEETING ROOM
// ==========================================

function MeetingRoom() {
  const { meetingCode } = useParams();
  const navigate = useNavigate();

  const [connection, setConnection] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [waitingStatus, setWaitingStatus] = useState(null);

  // Get LiveKit token
  const connectToMeeting = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      setWaitingStatus(null);

      const response = await api.post(`/livekit/${meetingCode}/token`);

      if (!response.data.success) {
        throw new Error("Unable to join this meeting.");
      }

      setConnection({
        token: response.data.token,
        serverUrl: response.data.serverUrl,
        meeting: response.data.meeting,
      });
    } catch (err) {
      const status = err.response?.data?.status;

      if (err.response?.status === 403) {
        if (["not_requested", "pending", "rejected"].includes(status)) {
          setConnection(null);
          setWaitingStatus(status);
          return;
        }
      }

      setError(
        err.response?.data?.message ||
          err.message ||
          "Unable to connect to the meeting.",
      );
    } finally {
      setLoading(false);
    }
  }, [meetingCode]);

  // Initial connection attempt
  useEffect(() => {
    let cancelled = false;

    const initialize = async () => {
      await connectToMeeting();
    };

    initialize();

    return () => {
      cancelled = true;
    };
  }, [connectToMeeting]);

  // Poll participant request status
  useEffect(() => {
    if (waitingStatus !== "pending" && waitingStatus !== "approved") {
      return;
    }

    let cancelled = false;

    const checkStatus = async () => {
      try {
        const response = await api.get(
          `/livekit/${meetingCode}/request-status`,
        );

        if (cancelled) return;

        const status = response.data.status;

        if (status === "rejected") {
          setWaitingStatus("rejected");
        }

        if (status === "approved") {
          setWaitingStatus("approved");
          await connectToMeeting();
        }

        if (response.data.meetingStatus === "ended") {
          setError("This meeting has already ended.");
          setWaitingStatus(null);
        }
      } catch (error) {
        console.error(
          "Request status error:",
          error.response?.data?.message || error.message,
        );
      }
    };

    const interval = setInterval(checkStatus, 3000);

    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, [waitingStatus, meetingCode, connectToMeeting]);

  const handleDisconnected = () => {
    navigate("/dashboard");
  };

  // Loading screen
  if (loading) {
    return (
      <div className="meeting-loading">
        <div className="meeting-loader"></div>
        <h2>Connecting to Meetora...</h2>
        <p>Preparing your meeting room.</p>
      </div>
    );
  }

  // Error screen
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

  // Waiting Room screen
  if (!connection && waitingStatus) {
    return (
      <WaitingRoom
        meetingCode={meetingCode}
        status={waitingStatus}
        onRequestJoin={setWaitingStatus}
      />
    );
  }

  if (!connection) return null;

  // Actual LiveKit meeting
  return (
    <div className="meeting-room-page">
      <div className="meeting-room-header">
        <h2>
          Meetora <span>/ {connection.meeting.title}</span>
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

        <HostControls
          meetingCode={meetingCode}
          hostId={connection.meeting.hostId}
          onMeetingEnded={handleDisconnected}
        />
      </LiveKitRoom>
    </div>
  );
}

export default MeetingRoom;
