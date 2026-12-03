// Червоний блок з текстом помилки і кнопкою «Спробувати ще раз»
function ErrorMessage({ message, onRetry = () => window.location.reload() }) {
  return (
    <div className="error-message" role="alert">
      <p>{message || 'Сталася помилка під час завантаження.'}</p>
      {onRetry && (
        <button type="button" className="btn btn--outline btn--small" onClick={onRetry}>
          Спробувати ще раз
        </button>
      )}
    </div>
  );
}

export default ErrorMessage;
