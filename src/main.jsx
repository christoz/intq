import React from 'react';
import ReactDOM from 'react-dom/client';
import UserSearch from '../exercises/03-react/UserSearch.jsx';
import Button from '../exercises/04-testing/Button.jsx';

function App() {
  return (
    <div style={{ padding: '2rem', fontFamily: 'system-ui, sans-serif' }}>
      <h1>React Exercises</h1>

      <section style={{ marginTop: '2rem', padding: '1.5rem', background: '#f5f5f5', borderRadius: '8px' }}>
        <h2>Exercise 3: UserSearch Component</h2>
        <UserSearch />
      </section>

      <section style={{ marginTop: '2rem', padding: '1.5rem', background: '#f5f5f5', borderRadius: '8px' }}>
        <h2>Exercise 4: Button Component (for testing)</h2>
        <Button onClick={() => alert('Button clicked!')}>Test Button</Button>
      </section>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
