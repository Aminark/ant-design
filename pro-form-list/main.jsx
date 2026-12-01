import React from 'react';
import { createRoot } from 'react-dom/client';
import { ProForm, ProFormList, ProFormText } from '@ant-design/pro-components';

function App() {
  const actions = React.useRef();
  const confirm = React.useRef();
  return (
    <>
      <p>
        Request removal of Alice, move her below Bob, then confirm. Bob should
        be the remaining row.
      </p>
      <button onClick={() => actions.current.remove(0)}>Request removal</button>{' '}
      <button onClick={() => actions.current.move(0, 1)}>
        Move first row down
      </button>{' '}
      <button onClick={() => confirm.current?.(true)}>Confirm removal</button>
      <ProForm submitter={false}>
        <ProFormList
          name="users"
          actionRef={actions}
          creatorButtonProps={false}
          initialValue={[{ name: 'Alice' }, { name: 'Bob' }]}
          actionGuard={{
            beforeRemoveRow: () =>
              new Promise((resolve) => {
                confirm.current = resolve;
              }),
          }}
        >
          <ProFormText name="name" />
        </ProFormList>
      </ProForm>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
