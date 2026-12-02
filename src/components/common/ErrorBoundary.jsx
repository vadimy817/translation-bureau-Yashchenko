import { Component } from 'react';

// Ловить помилки під час рендеру, щоб замість білого екрана показати повідомлення
class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error('Помилка в інтерфейсі:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="fatal-error">
          <h1>Щось пішло не так</h1>
          <p>Спробуйте оновити сторінку. Якщо помилка повторюється — зателефонуйте нам.</p>
          <button type="button" className="btn" onClick={() => window.location.reload()}>
            Оновити сторінку
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
