import { useState, useEffect } from "react";
import ModalWithForm from "../ModalWithForm/ModalWithForm";

function RegisterModal({ isOpen, onClose, onRegister, onSignIn }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  useEffect(() => {
    if (!isOpen) {
      setEmail("");
      setPassword("");
      setName("");
    }
  }, [isOpen]);

  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const isPasswordValid = password.length >= 8;
  const isNameValid = name.trim().length >= 2;
  const isFormValid = isEmailValid && isPasswordValid && isNameValid;

  const handleSubmit = (event) => {
    event.preventDefault();
    onRegister({ email, password, name });
  };

  return (
    <ModalWithForm
      title="Sign up"
      buttonText="Sign up"
      isOpen={isOpen}
      onClose={onClose}
      onSubmit={handleSubmit}
      isValid={isFormValid}
      footer={
        <p className="modal__footer">
          or{" "}
          <button className="modal__switch" type="button" onClick={onSignIn}>
            Sign in
          </button>
        </p>
      }
    >
      <label className="modal__label">
        Email
        <input
          className="modal__input"
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />
      </label>

      <label className="modal__label">
        Password
        <input
          className="modal__input"
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />
      </label>

      <label className="modal__label">
        Username
        <input
          className="modal__input"
          type="text"
          placeholder="Enter your username"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
        />
        {name.length > 0 && !isNameValid && (
          <span className="modal__error">
            Username must be at least 2 characters
          </span>
        )}
      </label>
    </ModalWithForm>
  );
}

export default RegisterModal;
