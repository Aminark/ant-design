import React from 'react';
import { createRoot } from 'react-dom/client';
import { useUrlSearchParams } from '@ant-design/pro-components';

function App() {
  const [, setQuery] = useUrlSearchParams();
  const [state, setState] = React.useState(window.history.state);
  return (
    <>
      <p>
        This navigation entry has a return route. Update the query string; the
        existing return route should still be present.
      </p>
      <button
        onClick={() => {
          setQuery({ page: 2 });
          setState(window.history.state);
        }}
      >
        Set page 2
      </button>
      <pre>{JSON.stringify(state, null, 2)}</pre>
    </>
  );
}
window.history.replaceState(
  { key: 'orders', idx: 3, usr: { from: '/customers' } },
  '',
  window.location.href,
);

createRoot(document.getElementById('root')).render(<App />);
