// Крутилка завантаження.
function Loader({ small = false, text = 'Завантаження...' }) {
  return (
    <div className={`loader ${small ? 'loader--small' : ''}`} role="status">
      <span className="loader__spinner" />
      {!small && <span>{text}</span>}
    </div>
  );
}

export default Loader;
