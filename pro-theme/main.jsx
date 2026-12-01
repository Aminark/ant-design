import React from 'react';
import { createRoot } from 'react-dom/client';
import { ConfigProvider } from 'antd';
import { ProTable } from '@ant-design/pro-components';

function App() {
  const [override, setOverride] = React.useState(false);
  return (
    <div style={{ background: '#ddd', padding: 24 }}>
      <p>
        Toggle the Tree background override. The search form should keep its
        white background.
      </p>
      <button onClick={() => setOverride(!override)}>
        Toggle Tree override
      </button>
      <ConfigProvider
        theme={{
          token: { colorBgContainer: '#ffffff' },
          components: override
            ? { Tree: { colorBgContainer: 'transparent' } }
            : {},
        }}
      >
        <ProTable
          headerTitle="Orders"
          rowKey="id"
          options={false}
          pagination={false}
          columns={[{ title: 'Name', dataIndex: 'name' }]}
          dataSource={[{ id: 1, name: 'First order' }]}
        />
      </ConfigProvider>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
