import React from 'react';
import { createRoot } from 'react-dom/client';
import { DragSortTable } from '@ant-design/pro-components';

function App() {
  const [rows, setRows] = React.useState([
    { order: { id: 'A' } },
    { order: { id: 'B' } },
  ]);
  return (
    <>
      <p>
        Drag the first handle below the second. The order should change to B, A.
      </p>
      <DragSortTable
        rowKey={(record) => record.order.id}
        dataSource={rows}
        dragSortKey="sort"
        columns={[
          { title: 'Move', dataIndex: 'sort', width: 110 },
          { title: 'Order', dataIndex: ['order', 'id'] },
        ]}
        pagination={false}
        search={false}
        toolBarRender={false}
        onDragSortEnd={(_from, _to, next) => setRows(next)}
      />
      <output>Order: {rows.map((row) => row.order.id).join(', ')}</output>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
