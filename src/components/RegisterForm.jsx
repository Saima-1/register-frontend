import { useState } from "react";
import Input from "./Input.jsx";
import Icon from "./Icon.jsx";
import { registerUser } from "../api.js";
import { countries } from "../countries.js";

const initialForm = {
  fullName: "", email: "", phone: "", dateOfBirth: "", gender: "",
  country: "", city: "", password: "", confirmPassword: "",
  agreedToTerms: false, newsletter: false,
};

const genders = [
  { value: "female", label: "Female" },
  { value: "male", label: "Male" },
  { value: "other", label: "Other" },
  { value: "prefer-not-to-say", label: "Prefer not to say" },
];

function getAge(dateString) {
  const dob = new Date(dateString);
  const today = new Date();
  let age = today.getFullYear() - dob.getFullYear();
  const m = today.getMonth() - dob.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) age--;
  return age;
}

function validate(f) {
  const e = {};
  if (f.fullName.trim().length < 2) e.fullName = "Enter your full name";
  if (!/^\S+@\S+\.\S+$/.test(f.email.trim())) e.email = "Enter a valid email address";
  if (!/^\+?[0-9\s-]{7,16}$/.test(f.phone.trim())) e.phone = "Enter a valid phone number";
  if (!f.dateOfBirth) e.dateOfBirth = "Select your date of birth";
  else if (getAge(f.dateOfBirth) < 13) e.dateOfBirth = "You must be at least 13 years old";
  if (!f.gender) e.gender = "Select one option";
  if (!f.country) e.country = "Select your country";
  if (f.password.length < 8 || !/[A-Za-z]/.test(f.password) || !/[0-9]/.test(f.password))
    e.password = "Use at least 8 characters with a letter and a number";
  if (f.confirmPassword !== f.password) e.confirmPassword = "Passwords do not match";
  if (!f.agreedToTerms) e.agreedToTerms = "Accept the terms to continue";
  return e;
}

function passwordStrength(p) {
  let score = 0;
  if (p.length >= 8) score++;
  if (/[a-z]/.test(p) && /[A-Z]/.test(p)) score++;
  if (/[0-9]/.test(p)) score++;
  if (/[^A-Za-z0-9]/.test(p)) score++;
  return score; // 0 - 4
}
const strengthLabels = ["Too short", "Weak", "Okay", "Good", "Strong"];

export default function RegisterForm({ onSuccess }) {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);

  const today = new Date().toISOString().split("T")[0];
  const strength = passwordStrength(form.password);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError("");

    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length) {
      setFormError("Please fix the highlighted fields.");
      return;
    }

    setLoading(true);
    try {
      const data = await registerUser({
        ...form,
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        city: form.city.trim(),
      });
      onSuccess(data.user);
    } catch (err) {
      setErrors(err.fields || {});
      setFormError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const passToggle = (
    <button
      type="button"
      className="icon-btn"
      onClick={() => setShowPass((s) => !s)}
      aria-label={showPass ? "Hide password" : "Show password"}
    >
      <Icon name={showPass ? "eyeOff" : "eye"} />
    </button>
  );

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <div className="form-head">
        <h2>Create your account</h2>
        <p>It takes about a minute. Everything you enter is saved securely.</p>
      </div>

      {formError && <div className="banner" role="alert">{formError}</div>}

      <div className="grid">
        <Input label="Full name" name="fullName" icon="user" placeholder="Ayesha Khan"
          autoComplete="name" value={form.fullName} onChange={handleChange} error={errors.fullName} />

        <Input label="Email address" name="email" type="email" icon="mail" placeholder="ayesha@example.com"
          autoComplete="email" value={form.email} onChange={handleChange} error={errors.email} />

        <Input label="Phone number" name="phone" type="tel" icon="phone" placeholder="+92 300 1234567"
          autoComplete="tel" value={form.phone} onChange={handleChange} error={errors.phone} />

        <Input label="Date of birth" name="dateOfBirth" type="date" icon="calendar" max={today}
          value={form.dateOfBirth} onChange={handleChange} error={errors.dateOfBirth} />

        <Input label="Country" name="country" icon="globe" error={errors.country}>
          <select id="country" name="country" value={form.country} onChange={handleChange}>
            <option value="">Select your country</option>
            {countries.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </Input>

        <Input label="City (optional)" name="city" icon="pin" placeholder="Karachi"
          autoComplete="address-level2" value={form.city} onChange={handleChange} />

        <div className={`field full ${errors.gender ? "has-error" : ""}`}>
          <span className="label">Gender</span>
          <div className="chips" role="radiogroup" aria-label="Gender">
            {genders.map((g) => (
              <label key={g.value} className={`chip ${form.gender === g.value ? "on" : ""}`}>
                <input type="radio" name="gender" value={g.value}
                  checked={form.gender === g.value} onChange={handleChange} />
                {g.label}
              </label>
            ))}
          </div>
          {errors.gender && <p className="error-text" role="alert">{errors.gender}</p>}
        </div>

        <Input label="Password" name="password" icon="lock" placeholder="At least 8 characters"
          type={showPass ? "text" : "password"} autoComplete="new-password"
          value={form.password} onChange={handleChange} error={errors.password} suffix={passToggle} />

        <Input label="Confirm password" name="confirmPassword" icon="lock" placeholder="Type it again"
          type={showPass ? "text" : "password"} autoComplete="new-password"
          value={form.confirmPassword} onChange={handleChange} error={errors.confirmPassword} />

        {form.password && (
          <div className="strength full" aria-live="polite">
            <div className="bars">
              {[1, 2, 3, 4].map((n) => (
                <span key={n} className={n <= strength ? `on s${strength}` : ""} />
              ))}
            </div>
            <small>Password strength: {strengthLabels[strength]}</small>
          </div>
        )}
      </div>

      <div className="checks">
        <label className="check">
          <input type="checkbox" name="agreedToTerms" checked={form.agreedToTerms} onChange={handleChange} />
          <span>I agree to the Terms of Service and Privacy Policy</span>
        </label>
        {errors.agreedToTerms && <p className="error-text" role="alert">{errors.agreedToTerms}</p>}

        <label className="check">
          <input type="checkbox" name="newsletter" checked={form.newsletter} onChange={handleChange} />
          <span>Send me product news and community updates</span>
        </label>
      </div>

      <button type="submit" className="btn btn-primary" disabled={loading}>
        {loading ? <><span className="spinner" /> Creating your account</> : "Create my account"}
      </button>
    </form>
  );
}
