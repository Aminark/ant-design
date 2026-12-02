import React from 'react';
import { createRoot } from 'react-dom/client';
import { ModalForm, ProFormText } from '@ant-design/pro-components';

function App() {
  const [record, setRecord] = React.useState({
    profile: { name: 'Alice', phone: '555-0100' },
  });
  return (
    <ModalForm
      open
      initialValues={record}
      title="Edit contact"
      submitter={false}
    >
      <ProFormText label="Name" name={['profile', 'name']} />
      <ProFormText label="Phone" name={['profile', 'phone']} />
      <button
        type="button"
        onClick={() => setRecord({ profile: { name: 'Bob' } })}
      >
        Edit Bob (no phone)
      </button>
    </ModalForm>
  );
}

createRoot(document.getElementById('root')).render(<App />);
