import { useAuth } from "./AuthContext";

export default function Tunnel() {
  const { restart } = useAuth();

  return (
    <section className="tunnel">
      <h1>Access Granted!</h1>

      <p className="success">
        Authentication Successful
      </p>

      <p>
        The tablet vibrates and a jadeite chime rings through the air.
      </p>

      <p>
        The earth trembles as the guardians slowly open the gate.
      </p>

      <p>
        You step into the secret tunnel, and your journey continues.
      </p>

      <button onClick={restart}>
        Restart Adventure
      </button>
    </section>
  );
}
