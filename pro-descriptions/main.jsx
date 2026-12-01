import React from 'react';
import { createRoot } from 'react-dom/client';
import { ProDescriptions } from '@ant-design/pro-components';

function App() {
  const [id, setId] = React.useState(1);
  const release = React.useRef();
  const request = async ({ id }) => {
    if (id === 1)
      await new Promise((resolve) => {
        release.current = resolve;
      });
    return { data: { name: 'Account ' + id } };
  };
  return (
    <>
      <p>
        Switch to account 2 while the first request is pending, then finish the
        first request. The detail should show Account 2.
      </p>
      <button onClick={() => setId(2)}>Switch to account 2</button>{' '}
      <button onClick={() => release.current?.()}>Finish first request</button>
      <ProDescriptions
        params={{ id }}
        request={request}
        columns={[{ title: 'Name', dataIndex: 'name' }]}
      />
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
