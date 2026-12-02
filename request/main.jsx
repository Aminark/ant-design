import React from 'react';
import { createRoot } from 'react-dom/client';
import { ProForm, ProFormText } from '@ant-design/pro-components';

function App() {
  const [open, setOpen] = React.useState(false);
  if (!open)
    return (
      <>
        <ProForm submitter={false} />
        <button onClick={() => setOpen(true)}>Open editors</button>
      </>
    );
  return (
    <div key="editors">
      <p>
        Billing and Shipping load different records for the same order. Each
        input should show its own contact.
      </p>
      <ProForm
        params={{ order: 1 }}
        request={async () => ({ name: 'Alice' })}
        submitter={false}
      >
        <ProFormText name="name" label="Billing" />
      </ProForm>
      <ProForm
        params={{ order: 1 }}
        request={async () => ({ name: 'Bob' })}
        submitter={false}
      >
        <ProFormText name="name" label="Shipping" />
      </ProForm>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
