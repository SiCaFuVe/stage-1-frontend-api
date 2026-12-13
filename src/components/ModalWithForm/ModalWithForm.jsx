import "./ModalWithForm.css";

function ModalWithForm({
  title,
  buttonText,
  isOpen,
  onClose,
  onSubmit,
  children,
  footer,
}) {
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
        >
          ×
        </button>

        <h2 className="modal__title">{title}</h2>

        <form className="modal__form" onSubmit={onSubmit}>
          {children}

          <button className="modal__submit" type="submit">
            {buttonText}
          </button>
        </form>

        {footer}
      </div>
    </div>
  );
}

export default ModalWithForm;
