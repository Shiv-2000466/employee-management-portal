import React from "react";

const EmployeeTable = ({ employees, onEdit, onDelete }) => {
  return (
    <table className="employee-table">
      <thead>
        <tr>
          <th>Name</th>
          <th>Title</th>
          <th>Department</th>
          <th>Email</th>
          <th>Status</th>
          <th style={{ textAlign: 'right' }}>Actions</th>
        </tr>
      </thead>
      <tbody>
        {employees?.map((employee) => (
          <tr key={employee.id}>
            <td>{employee.name}</td>
            <td>{employee.title}</td>
            <td>{employee.department}</td>
            <td>{employee.email}</td>
            <td>{employee.status}</td>
            <td style={{ textAlign: 'right' }}>
              <button
                type="button"
                className="btn btn-edit"
                onClick={() => onEdit && onEdit(employee)}
              >
                Edit
              </button>
              <button
                type="button"
                className="btn btn-delete"
                onClick={() => onDelete && onDelete(employee.id)}
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default EmployeeTable;
