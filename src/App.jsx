import { useEffect, useState } from "react";
import RegisterForm from "./components/RegisterForm.jsx";
import SuccessCard from "./components/SuccessCard.jsx";
import { getMemberCount } from "./api.js";

const initials = ["AK", "MR", "SJ", "TH"];

export default function App() {
  const [registered, setRegistered] = useState(null);
  const [count, setCount] = useState(null);

  useEffect(() => {
    getMemberCount().then(setCount);
  }, []);

  const handleSuccess = (user) => {
    setRegistered(user);
    setCount((c) => (c === null ? c : c + 1));
  };

  return (
    <div className="shell">
      <aside className="brand">
        <div className="orb orb-gold" />
        <div className="orb orb-ring" />

        <div className="logo">
          <span className="logo-mark" />
          Orbit
        </div>

        <div className="brand-copy">
          <h1>Join the people building things together.</h1>
          <p>
            One account gives you a seat at every workshop, meetup and late-night build session in
            the community.
          </p>

          <div className="social">
            <div className="avatars">
              {initials.map((i) => <span key={i}>{i}</span>)}
            </div>
            <p>
              {count === null
                ? "Join our growing community"
                : count === 0
                ? "Be the first to join"
                : `${count.toLocaleString()} ${count === 1 ? "person has" : "people have"} already joined`}
            </p>
          </div>
        </div>
      </aside>

      <main className="panel">
        <div className="card">
          {registered ? (
            <SuccessCard user={registered} onReset={() => setRegistered(null)} />
          ) : (
            <RegisterForm onSuccess={handleSuccess} />
          )}
        </div>
      </main>
    </div>
  );
}
