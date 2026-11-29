import Icon from "./Icon.jsx";

// A labelled input with an icon, optional right-side button and an error message
export default function Input({ label, name, icon, error, suffix, className = "", children, ...props }) {
  return (
    <div className={`field ${error ? "has-error" : ""} ${className}`}>
      <label htmlFor={name}>{label}</label>
      <div className="control">
        {icon && <span className="control-icon"><Icon name={icon} /></span>}
        {children ? (
          children
        ) : (
          <input id={name} name={name} aria-invalid={!!error} {...props} />
        )}
        {suffix}
      </div>
      {error && <p className="error-text" role="alert">{error}</p>}
    </div>
  );
}
