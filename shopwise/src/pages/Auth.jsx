import { useState } from 'react';
import { Link } from 'react-router-dom';

// UI-only authentication screen (bonus feature) – no backend involved.
export default function Auth({ mode }) {
  const isLogin = mode === 'login';
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [done, setDone] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (!isLogin && !form.name.trim()) next.name = 'Enter your name.';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Enter a valid email address.';
    if (form.password.length < 6) next.password = 'Use at least 6 characters.';
    setErrors(next);
    if (Object.keys(next).length === 0) setDone(true);
  };

  if (done) {
    return (
      <div className="state">
        <h2>{isLogin ? 'Welcome back' : 'Account created'}</h2>
        <p>This is a demo screen, so nothing was saved.</p>
        <Link to="/products" className="btn">Continue shopping</Link>
      </div>
    );
  }

  return (
    <form className="auth" onSubmit={handleSubmit} noValidate>
      <h1>{isLogin ? 'Log in' : 'Create account'}</h1>
      {!isLogin && (
        <label>
          Name
          <input name="name" value={form.name} onChange={handleChange} autoComplete="name" />
          {errors.name && <span className="err">{errors.name}</span>}
        </label>
      )}
      <label>
        Email
        <input name="email" type="email" value={form.email} onChange={handleChange} autoComplete="email" />
        {errors.email && <span className="err">{errors.email}</span>}
      </label>
      <label>
        Password
        <input name="password" type="password" value={form.password} onChange={handleChange} autoComplete={isLogin ? 'current-password' : 'new-password'} />
        {errors.password && <span className="err">{errors.password}</span>}
      </label>
      <button className="btn block" type="submit">{isLogin ? 'Log in' : 'Create account'}</button>
      <p className="muted center">
        {isLogin ? (
          <>New here? <Link to="/register">Create an account</Link></>
        ) : (
          <>Already registered? <Link to="/login">Log in</Link></>
        )}
      </p>
    </form>
  );
}
