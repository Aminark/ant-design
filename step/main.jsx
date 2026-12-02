import React from 'react';
import { createRoot } from 'react-dom/client';
import { StepsForm, ProFormText } from '@ant-design/pro-components';

function App() {
  const [events, setEvents] = React.useState([]);
  const log = (message) => setEvents((previous) => [...previous, message]);
  return (
    <>
      <p>
        Submit the final step. Its validation returns false, so the wizard
        should never call save.
      </p>
      <StepsForm
        onFinish={async () => {
          log('Wizard saved');
          return false;
        }}
      >
        <StepsForm.StepForm
          name="confirm"
          title="Confirm"
          onFinish={async () => {
            log('Step declined');
            return false;
          }}
        >
          <ProFormText name="reference" initialValue="Invoice 7" />
        </StepsForm.StepForm>
      </StepsForm>
      <output>{events.join(' / ')}</output>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
