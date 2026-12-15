import { useEffect } from "react";
import closeIcon from "../../assets/return.svg";
import "../ModalWithForm/ModalWithForm.css";

function SuccessModal({ isOpen, onClose, onSignIn }) {
  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose]);
  if (!isOpen) {
    return null;
  }

  const handleOverlayClick = (event) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="modal modal__success" onClick={handleOverlayClick}>
      <div className="modal__container modal__container_success">
        <button
          className="modal__close"
          type="button"
          aria-label="Close modal"
          onClick={onClose}
        >
          <img src={closeIcon} alt="" className="modal__close-icon" />
        </button>

        <h2 className="modal__title">Registration successfully completed!</h2>

        <button
          className="modal__switch modal__switch_success"
          type="button"
          onClick={onSignIn}
        >
          Sign in
        </button>
      </div>
    </div>
  );
}

export default SuccessModal;
