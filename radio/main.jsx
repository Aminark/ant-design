import React from 'react';
import { createRoot } from 'react-dom/client';
import { Radio, Table } from 'antd';

function App() {
  const [mode, setMode] = React.useState('manual');
  return (
    <>
      <p>
        Pick a row. The selected mode should stay Manual, and the selected row
        should move.
      </p>
      <Radio.Group
        value={mode}
        onChange={(event) => setMode(event.target.value)}
      >
        <Radio value="manual">Manual</Radio>
        <Table
          rowSelection={{ type: 'radio', defaultSelectedRowKeys: [1] }}
          pagination={false}
          columns={[{ title: 'Order', dataIndex: 'order' }]}
          dataSource={[
            { key: 1, order: 'One' },
            { key: 2, order: 'Two' },
          ]}
        />
      </Radio.Group>
      <output>Mode: {String(mode)}</output>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
