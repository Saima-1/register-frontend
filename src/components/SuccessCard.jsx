export default function SuccessCard({ user, onReset }) {
  const firstName = user.fullName.split(" ")[0];

  return (
    <div className="success">
      <svg className="check-icon" viewBox="0 0 52 52" aria-hidden="true">
        <circle className="check-circle" cx="26" cy="26" r="24" />
        <path className="check-mark" d="M14 27l8 8 16-17" />
      </svg>
      <h2>Welcome aboard, {firstName}!</h2>
      <p>
        Your account is ready. We saved it under <strong>{user.email}</strong>, so you can sign in
        with that address.
      </p>
      <button type="button" className="btn btn-ghost" onClick={onReset}>
        Register another person
      </button>
    </div>
  );
}
