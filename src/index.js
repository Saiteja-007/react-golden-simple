import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

// BREAKING: ReactDOM.render() is deprecated in React 18
// Must use createRoot() from 'react-dom/client' instead
ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root'),
  // BREAKING: render callback is removed in React 18
  // Must use useEffect in the component instead
  () => {
    console.log('App rendered successfully');
  }
);
