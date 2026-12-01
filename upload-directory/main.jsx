import React from 'react';
import { createRoot } from 'react-dom/client';
import { Upload } from 'antd';

function App() {
  const [entries, setEntries] = React.useState([]);
  return (
    <>
      <p>
        Choose a folder containing two files with the same name in different
        subfolders. Each event should report the path and date of the selected
        file.
      </p>
      <Upload
        directory
        beforeUpload={() => false}
        showUploadList={false}
        onChange={({ file, fileList }) => {
          const source = fileList.find(
            (item) => item.uid === file.uid,
          ).originFileObj;
          setEntries((prev) => [
            ...prev,
            {
              name: file.name,
              selectedPath: source.webkitRelativePath,
              eventPath: file.webkitRelativePath,
              selectedModified: source.lastModified,
              eventModified: file.lastModified,
            },
          ]);
        }}
      >
        <button>Choose directory</button>
      </Upload>
      <pre>{JSON.stringify(entries, null, 2)}</pre>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
