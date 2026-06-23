import React from "react";

const EmployeeToolbar = ({ onAdd, onExport, searchValue, onSearch }) => {
  return (
    <div className="employee-toolbar">
      <div className="toolbar-actions">
        <button type="button" onClick={onAdd}>
          Add Employee
        </button>
        <button type="button" onClick={onExport}>
          Export
        </button>
      </div>
      <div className="toolbar-search">
        <input
          type="text"
          value={searchValue}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Search employees..."
        />
      </div>
    </div>
  );
};

export default EmployeeToolbar;
