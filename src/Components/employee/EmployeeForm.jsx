import React from "react";

const EmployeeForm = ({ values, onChange, onSubmit }) => {
  return (
    <form className="employee-form" onSubmit={onSubmit}>
      <div className="form-field">
        <label>Name</label>
        <input
          type="text"
          name="name"
          value={values.name || ""}
          onChange={onChange}
        />
      </div>
      <div className="form-field">
        <label>Title</label>
        <input
          type="text"
          name="title"
          value={values.title || ""}
          onChange={onChange}
        />
      </div>
      <div className="form-field">
        <label>Department</label>
        <input
          type="text"
          name="department"
          value={values.department || ""}
          onChange={onChange}
        />
      </div>
      <div className="form-field">
        <label>Email</label>
        <input
          type="email"
          name="email"
          value={values.email || ""}
          onChange={onChange}
        />
      </div>
      <div className="form-field">
        <label>Phone</label>
        <input
          type="tel"
          name="phone"
          value={values.phone || ""}
          onChange={onChange}
        />
      </div>
      <div className="form-field">
        <label>Status</label>
        <select name="status" value={values.status || "Active"} onChange={onChange}>
          <option>Active</option>
          <option>Inactive</option>
          <option>On Leave</option>
        </select>
      </div>
      <div className="form-actions">
        <button type="submit">Save</button>
      </div>
    </form>
  );
};

export default EmployeeForm;
