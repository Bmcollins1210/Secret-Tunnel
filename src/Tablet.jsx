import { useState } from "react";
import { useAuth } from "./AuthContext";

export default function Tablet() {
  const { authenticate, restart } = useAuth();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    setError("");
    setLoading(true);

    try {
      await authenticate();
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="tablet">
      <h1>The Stone Tablet</h1>

      <p>
        The guardians hear your name and motion for you to approach.
      </p>

      <p>"Only those who are pure of heart may pass."</p>

      <p>
        One of the guardians presents a mysterious stone tablet.
      </p>

      <p>
        Place your hand upon the tablet to reveal your true identity.
      </p>

      <form onSubmit={handleSubmit}>
        <button type="submit" disabled={loading}>
          {loading
            ? "Verifying your identity..."
            : "Place Your Palm on the Tablet"}
        </button>
      </form>

      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}

      <button
        type="button"
        className="secondary"
        onClick={restart}
        disabled={loading}
      >
        Return to Entrance
      </button>
    </section>
  );
}
