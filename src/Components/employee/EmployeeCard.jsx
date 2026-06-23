import React from "react";

const EmployeeCard = ({ employee }) => {
  if (!employee) return null;

  return (
    <div className="employee-card">
      <h2>{employee.name}</h2>
      <p>{employee.title}</p>
      <p>{employee.department}</p>
      <p>Status: {employee.status}</p>
    </div>
  );
};

export default EmployeeCard;
