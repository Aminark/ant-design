import React from 'react';
import { createRoot } from 'react-dom/client';
import { Table } from 'antd';

class Invoice {
  constructor(key) {
    this.key = key;
  }
  get reference() {
    return 'INV-' + this.key;
  }
}
const data = [new Invoice(1), new Invoice(2)];
function App() {
  const [filtered, setFiltered] = React.useState(false);
  return (
    <>
      <p>Filter for INV-2. The matching invoice should stay visible.</p>
      <button onClick={() => setFiltered(!filtered)}>Toggle filter</button>
      <Table
        dataSource={data}
        pagination={false}
        columns={[
          {
            title: 'Reference',
            dataIndex: 'reference',
            filters: [{ text: 'Second invoice', value: 'INV-2' }],
            filteredValue: filtered ? ['INV-2'] : null,
            onFilter: (value, row) => row.reference === value,
          },
        ]}
      />
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
