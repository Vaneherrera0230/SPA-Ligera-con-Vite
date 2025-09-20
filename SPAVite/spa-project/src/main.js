import React from 'react';
import ReactDOM from 'react-dom';
import { BrowserRouter as Router } from 'react-router-dom';
import { GlobalStateProvider } from './state/globalState';
import App from './App';
import './styles/main.css';

const Main = () => (
  <GlobalStateProvider>
    <Router>
      <App />
    </Router>
  </GlobalStateProvider>
);

ReactDOM.render(<Main />, document.getElementById('app'));