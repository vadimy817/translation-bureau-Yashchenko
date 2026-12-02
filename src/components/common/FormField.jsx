// Підпис + поле + текст помилки. Саме поле передається як children
function FormField({ label, htmlFor, error, hint, children }) {
  return (
    <div className={`form__field ${error ? 'form__field--error' : ''}`}>
      {label && <label htmlFor={htmlFor}>{label}</label>}
      {children}
      {hint && !error && <small className="form__hint">{hint}</small>}
      {error && <small className="form__error">{error}</small>}
    </div>
  );
}

export default FormField;
