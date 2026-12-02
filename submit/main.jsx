import React from 'react';
import { createRoot } from 'react-dom/client';
import { ProForm, ProFormText } from '@ant-design/pro-components';

function App() {
  const [saves, setSaves] = React.useState(0);
  const form = React.useRef();
  const pending = React.useRef([]);
  const save = () => {
    setSaves((n) => n + 1);
    return new Promise((resolve) => pending.current.push(resolve));
  };
  return (
    <>
      <p>
        Submit twice before completing the save. Only one call should be
        pending; after completion a new submission should work.
      </p>
      <ProForm formRef={form} loading={false} onFinish={save} submitter={false}>
        <ProFormText name="order" initialValue="Order 7" />
      </ProForm>
      <button onClick={() => form.current.submit()}>Submit order</button>{' '}
      <button
        onClick={() =>
          pending.current.splice(0).forEach((resolve) => resolve(true))
        }
      >
        Complete save
      </button>
      <p>
        <output>Save calls: {saves}</output>
      </p>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
