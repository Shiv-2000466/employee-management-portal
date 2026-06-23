import React from "react";

const EmployeeDetailsCard = ({ employee }) => {
  if (!employee) return null;

  return (
    <div className="employee-details-card">
      <h2>{employee.name}</h2>
      <p><strong>Title:</strong> {employee.title}</p>
      <p><strong>Department:</strong> {employee.department}</p>
      <p><strong>Email:</strong> {employee.email}</p>
      <p><strong>Phone:</strong> {employee.phone}</p>
      <p><strong>Status:</strong> {employee.status}</p>
    </div>
  );
};

export default EmployeeDetailsCard;
