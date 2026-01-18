import { useState } from "react";

function Registration({ onSuccess }) {
  const [isRegistered, setIsRegistered] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsRegistered(true);
  };

  if (isRegistered) {
    return (
      <div>
        <h2>✅ Registration Successful</h2>
        <button onClick={onSuccess}>Go to Login</button>
      </div>
    );
  }

  return (
    <div>
      <h2>Register</h2>

      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Name" required />
        <input type="email" placeholder="Email" required />
        <input type="password" placeholder="Password" required />

        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default Registration;