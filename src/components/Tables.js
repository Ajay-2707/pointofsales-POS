import React from "react";
import "../styles/Tables.css"; // make sure path matches

export default function Tables({ onTableSelect }) {
  const tables = [
    "Table 1", "Table 2", "Table 3", "Table 4",
    "Table 5", "Table 6", "Table 7", "Table 8",
    "Table 9", "Table 10", "Table 11", "Table 12",
    "Table 9", "Table 10", "Table 11", "Table 12"
  ];

  return (
    <div className="table-containers">
      <h2 className="table-header">Dine-In</h2>
      <div className="tables">
        {tables.map((t) => (
          <button key={t} onClick={() => onTableSelect(t)}>
            {t}
          </button>
        ))}
      </div>
    </div>
  );
}
