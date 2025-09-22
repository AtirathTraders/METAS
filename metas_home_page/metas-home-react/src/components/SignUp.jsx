import React, { useState } from "react";
import { auth, db } from "../firebase";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { ref, set } from "firebase/database";
import { useNavigate, Link } from "react-router-dom";

export default function SignUp() {
  const [formData, setFormData] = useState({ 
    name: "", 
    email: "", 
    password: "",
    phone: ""
  });
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errorMessage) setErrorMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setIsLoading(true);
    
    try {
      // Create user in Firebase Auth
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        formData.email,
        formData.password
      );

      // Set displayName in Firebase Authentication
      await updateProfile(userCredential.user, {
        displayName: formData.name
      });

      // Save user info in Realtime Database
      await set(ref(db, "users/" + userCredential.user.uid), {
        name: formData.name,
        email: formData.email,
        phone: formData.phone || "Not provided",
        createdAt: new Date().toISOString(),
        uid: userCredential.user.uid
      });

      alert("✅ Account created successfully!");
      navigate("/signin");
    } catch (error) {
      console.error("Signup error:", error);
      
      if (error.code === "auth/email-already-in-use") {
        setErrorMessage("This email is already registered. Please go to login page.");
      } else if (error.code === "auth/weak-password") {
        setErrorMessage("Password should be at least 6 characters.");
      } else if (error.code === "auth/invalid-email") {
        setErrorMessage("Please enter a valid email address.");
      } else {
        setErrorMessage("Error creating account. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <img src="/icon.png" alt="Logo" className="auth-logo" />
      <h2>Create Account</h2>
      
      <form onSubmit={handleSubmit} className="auth-form">
        <div className="form-group">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            required
            className="form-input"
          />
        </div>

        <div className="form-group">
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
            className="form-input"
          />
        </div>

        <div className="form-group">
          <input
            type="tel"
            name="phone"
            placeholder="Phone Number (along with + country code)"
            value={formData.phone}
            onChange={handleChange}
            className="form-input"
          />
        </div>

        <div className="form-group">
          <input
            type="password"
            name="password"
            placeholder="Password (min. 6 characters)"
            value={formData.password}
            onChange={handleChange}
            required
            minLength={6}
            className="form-input"
          />
        </div>
        
        {/* Error message display */}
        {errorMessage && (
          <div className="error-message">
            ⚠️ {errorMessage}
          </div>
        )}
        
        <button 
          type="submit" 
          className="auth-button"
          disabled={isLoading}
        >
          {isLoading ? "Creating Account..." : "Create Account"}
        </button>
        
        {/* Login and Home links */}
        <div className="auth-links">
          <p>
            Already have an account? <Link to="/signin" className="auth-link">Login here</Link>
          </p>
          <p>
            Go back to <Link to="/" className="auth-link">Home</Link>
          </p>
        </div>
      </form>

      <style jsx>{`
        .auth-container {
          max-width: 400px;
          margin: 2rem auto;
          padding: 2rem;
          background: rgba(0, 0, 0, 0.8);
          border-radius: 12px;
          border: 1px solid gold;
          text-align: center;
          color: white;
        }

        .auth-logo {
          width: 60px;
          height: 50px;
          margin-bottom: 1rem;
        }

        h2 {
          color: gold;
          margin-bottom: 1.5rem;
          font-size: 1.8rem;
        }

        .auth-form {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .form-group {
          text-align: left;
        }

        .form-input {
          width: 100%;
          padding: 12px;
          border: 1px solid gold;
          border-radius: 6px;
          background: rgba(255, 255, 255, 0.1);
          color: white;
          font-size: 14px;
        }

        .form-input::placeholder {
          color: #ccc;
        }

        .form-input:focus {
          outline: none;
          border-color: #ffd700;
          box-shadow: 0 0 5px rgba(255, 215, 0, 0.5);
        }

        .auth-button {
          padding: 12px;
          background: gold;
          color: black;
          border: none;
          border-radius: 6px;
          font-weight: bold;
          cursor: pointer;
          transition: background 0.3s;
        }

        .auth-button:hover:not(:disabled) {
          background: #ffd700;
        }

        .auth-button:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .error-message {
          background: rgba(255, 0, 0, 0.1);
          color: #ff6b6b;
          padding: 10px;
          border-radius: 6px;
          border: 1px solid #ff6b6b;
          font-size: 14px;
        }

        .auth-links {
          margin-top: 1rem;
        }

        .auth-links p {
          margin: 0.5rem 0;
          color: #ccc;
        }

        .auth-link {
          color: gold;
          text-decoration: none;
        }

        .auth-link:hover {
          text-decoration: underline;
        }
      `}</style>
    </div>
  );
}