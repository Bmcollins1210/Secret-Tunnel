import { useState } from "react";
import { useAuth } from "./AuthContext";

export default function Entrance() {
  const { signup } = useAuth();

  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    setError("");
    setLoading(true);

    try {
      await signup(name);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="entrance">
      <h1>Cave Entrance</h1>

      <p>
        Your journey has brought you to the base of a rocky mountain.
      </p>

      <p>
        A sturdy metal gate blocks the path through the mountain.
      </p>

      <p>
        Two giant badgers guard the entrance. One looks at you
        and asks, "Who approaches? Speak your name."
      </p>

      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Your Name</label>

        <input
          id="name"
          name="name"
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Enter your name"
          required
          disabled={loading}
        />

        <button type="submit" disabled={loading}>
          {loading ? "Speaking to the guardians..." : "Respond"}
        </button>
      </form>

      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
    </section>
  );
}
