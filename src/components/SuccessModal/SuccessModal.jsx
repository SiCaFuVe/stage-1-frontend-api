import "../ModalWithForm/ModalWithForm.css";

function SuccessModal({ isOpen, onClose, onSignIn }) {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="modal">
      <div className="modal__container">
        <button
          className="modal__close"
          type="button"
          aria-label="Close modal"
          onClick={onClose}
        ></button>

        <h2 className="modal__title">Registration successfully completed!</h2>

        <button className="modal__switch" type="button" onClick={onSignIn}>
          Sign in
        </button>
      </div>
    </div>
  );
}

export default SuccessModal;
