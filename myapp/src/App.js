import React from "react";

function App() {

  const pipelines = [
    { id: 1, name: "Build Pipeline", status: "Success" },
    { id: 2, name: "Release Pipeline", status: "Running" },
    { id: 3, name: "Testing Pipeline", status: "Failed" }
  ];

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>Azure DevOps Dashboard</h1>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Pipeline Name</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {pipelines.map((pipeline) => (
            <tr key={pipeline.id}>
              <td>{pipeline.id}</td>
              <td>{pipeline.name}</td>
              <td>{pipeline.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;