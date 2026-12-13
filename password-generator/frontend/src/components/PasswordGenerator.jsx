
import React, { useState } from "react";
import {
  Copy,
  RefreshCw,
  LockKeyhole,
  Check,
  Eye,
  EyeOff
} from "lucide-react";

import StrengthMeter from "./StrengthMeter";

function PasswordGenerator() {
  const [length, setLength] = useState(16);

  const [options, setOptions] = useState({
    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: true
  });

  const [password, setPassword] = useState("");
  const [strength, setStrength] = useState("Not generated");
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(true);
  const [message, setMessage] = useState("");

  // Toggle character options
  const toggleOption = (key) => {
    setOptions((prev) => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  // Calculate password strength
  const calculateStrength = () => {
    const selectedGroups = Object.values(options).filter(Boolean).length;

    let score = 0;

    if (length >= 8) score++;
    if (length >= 12) score++;
    if (selectedGroups >= 3) score++;
    if (selectedGroups === 4) score++;

    if (score <= 1) return "Weak";
    if (score === 2) return "Medium";
    if (score === 3) return "Strong";

    return "Very Strong";
  };

  // Generate password using Python Flask API
  const generatePassword = async () => {
    setMessage("");
    setCopied(false);

    const selectedGroups =
      Object.values(options).filter(Boolean).length;

    if (selectedGroups === 0) {
      setMessage("Please select at least one option!");
      return;
    }

    if (length < selectedGroups) {
      setMessage(
        `Password length must be at least ${selectedGroups}`
      );
      return;
    }

    try {
      setLoading(true);

      const response = await fetch("/generate-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          length: length,
          uppercase: options.uppercase,
          lowercase: options.lowercase,
          numbers: options.numbers,
          symbols: options.symbols
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Password generation failed"
        );
      }

      setPassword(data.password);
      setStrength(calculateStrength());
      setShowPassword(true);
      setMessage("Password generated successfully!");

    } catch (error) {
      setMessage(
        error.message || "Unable to connect to Python server"
      );
    } finally {
      setLoading(false);
    }
  };

  // Copy password
  const copyPassword = async () => {
    if (!password) {
      setMessage("Generate a password first!");
      return;
    }

    try {
      await navigator.clipboard.writeText(password);
      setCopied(true);
      setMessage("Password copied successfully!");

      setTimeout(() => {
        setCopied(false);
      }, 2000);

    } catch {
      setMessage("Unable to copy password. Copy it manually.");
    }
  };

  return (
    <section className="generator-card">

      {/* Header */}
      <div className="card-heading">
        <div className="card-icon">
          <LockKeyhole size={23} />
        </div>

        <div>
          <h2>Password Generator</h2>
          <p>Create your secure password</p>
        </div>
      </div>

      {/* Password Length */}
      <label>Password Length</label>

      <div className="length-display">
        <input
          type="range"
          min="4"
          max="50"
          value={length}
          onChange={(e) => setLength(Number(e.target.value))}
        />

        <span>{length}</span>
      </div>

      {/* Character Options */}
      <h3>Character Options</h3>

      <div className="options">

        <label>
          <input
            type="checkbox"
            checked={options.uppercase}
            onChange={() => toggleOption("uppercase")}
          />
          Uppercase
        </label>

        <label>
          <input
            type="checkbox"
            checked={options.lowercase}
            onChange={() => toggleOption("lowercase")}
          />
          Lowercase
        </label>

        <label>
          <input
            type="checkbox"
            checked={options.numbers}
            onChange={() => toggleOption("numbers")}
          />
          Numbers
        </label>

        <label>
          <input
            type="checkbox"
            checked={options.symbols}
            onChange={() => toggleOption("symbols")}
          />
          Symbols
        </label>

      </div>

      {/* Password Display */}
      <div className="password-output">

        <span className={password ? "generated-password" : ""}>
          {password
            ? showPassword
              ? password
              : "•".repeat(password.length)
            : "Your password will appear here"}
        </span>

        <div className="password-actions">

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            aria-label="Toggle password visibility"
            title="Show or hide password"
          >
            {showPassword
              ? <Eye size={19} />
              : <EyeOff size={19} />}
          </button>

          <button
            type="button"
            onClick={copyPassword}
            aria-label="Copy password"
            title="Copy password"
          >
            {copied
              ? <Check size={19} />
              : <Copy size={19} />}
          </button>

        </div>
      </div>

      {/* Strength Meter */}
      <StrengthMeter strength={strength} />

      {/* Message */}
      {message && (
        <p className="message" role="status">
          {message}
        </p>
      )}

      {/* Generate Button */}
      <button
        className="generate-btn"
        onClick={generatePassword}
        disabled={loading}
      >
        <RefreshCw size={19} />
        {loading ? "Generating..." : "Generate Password"}
      </button>

    </section>
  );
}

export default PasswordGenerator;
