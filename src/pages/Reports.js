import React from "react";
import "../styles/Reports.css"

export default function Reports() {
  // Use an array instead of object
  const reports = [
    "Report-1",
    "Report-2",
    "Report-3",
    "Report-4",
    "Report-5",
    "Report-6",
    "Report-7",
  ];

  return (
    <div className="report">
      {reports.map((item, i) => (
        <div key={i} className="report-card">
          {item}
        </div>
      ))}
    </div>
  );
}
