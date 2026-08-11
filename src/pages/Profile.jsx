import { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";

function Profile() {
  const [profile, setProfile] = useState(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await axiosInstance.get("/profile");

        const user = response.data.user || response.data.profile;

        setProfile(user);

        setName(user?.name || "");
        setEmail(user?.email || "");
      } catch (error) {
        console.error("Profile error:", error);

        setError(
          error.response?.data?.message ||
            "Failed to load profile"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      setMessage("");
      setError("");

      const response = await axiosInstance.put(
        "/profile",
        {
          name,
        }
      );

      const updatedUser =
        response.data.user ||
        response.data.profile;

      setProfile(updatedUser);

      setName(updatedUser?.name || name);

      setMessage(
        response.data.message ||
          "Profile updated successfully"
      );
    } catch (error) {
      console.error("Update profile error:", error);

      setError(
        error.response?.data?.message ||
          "Failed to update profile"
      );
    }
  };

  if (loading) {
    return <p>Loading profile...</p>;
  }

  if (!profile && error) {
    return <p>{error}</p>;
  }

  return (
    <div>
      <h2>My Profile</h2>

      {message && <p>{message}</p>}

      {error && <p>{error}</p>}

      <form onSubmit={handleUpdate}>
        <div>
          <label>Name</label>
          <br />

          <input
            type="text"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
          />
        </div>

        <br />

        <div>
          <label>Email</label>
          <br />

          <input
            type="email"
            value={email}
            disabled
          />
        </div>

        <br />

        <button type="submit">
          Update Profile
        </button>
      </form>
    </div>
  );
}

export default Profile;