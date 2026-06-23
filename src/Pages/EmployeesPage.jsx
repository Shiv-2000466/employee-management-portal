import React, { useState, useMemo } from "react";
import EmployeeTable from "../Components/employee/EmployeeTable";
import EmployeeToolbar from "../Components/employee/EmployeeToolbar";
import EmployeeForm from "../Components/employee/EmployeeForm";
import "../Styles/employees.css";

const initialData = [
  { id: 1, name: "Alice Johnson", title: "Product Manager", department: "Product", email: "alice.johnson@example.com", phone: "555-0142", status: "Active" },
  { id: 2, name: "Bob Smith", title: "Senior Engineer", department: "Engineering", email: "bob.smith@example.com", phone: "555-0187", status: "Active" },
  { id: 3, name: "Carol Lee", title: "UX Designer", department: "Design", email: "carol.lee@example.com", phone: "555-0123", status: "On Leave" },
  { id: 4, name: "David Kim", title: "HR Specialist", department: "People Ops", email: "david.kim@example.com", phone: "555-0166", status: "Active" },
  { id: 5, name: "Eva Green", title: "Data Analyst", department: "Data", email: "eva.green@example.com", phone: "555-0199", status: "Inactive" },
];

const EmployeesPage = () => {
  const [employees, setEmployees] = useState(initialData);
  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formValues, setFormValues] = useState({});

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return employees;
    return employees.filter((e) =>
      `${e.name} ${e.title} ${e.department} ${e.email}`.toLowerCase().includes(q)
    );
  }, [employees, search]);

  const handleAdd = () => {
    setFormValues({});
    setIsModalOpen(true);
  };

  const handleEdit = (employee) => {
    setFormValues(employee);
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    if (!window.confirm("Delete this employee?")) return;
    setEmployees((prev) => prev.filter((p) => p.id !== id));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormValues((fv) => ({ ...fv, [name]: value }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (formValues.id) {
      setEmployees((prev) => prev.map((p) => (p.id === formValues.id ? formValues : p)));
    } else {
      const id = Date.now();
      setEmployees((prev) => [...prev, { ...formValues, id }]);
    }
    setIsModalOpen(false);
  };

  const handleExport = () => {
    const rows = [Object.keys(employees[0] || {}).join(",")];
    employees.forEach((r) => rows.push(Object.values(r).join(",")));
    const csv = rows.join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "employees.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="employees-page">
      <header className="page-header">
        <h1>Employee Directory</h1>
      </header>

      <EmployeeToolbar
        onAdd={handleAdd}
        onExport={handleExport}
        searchValue={search}
        onSearch={setSearch}
      />

      <div className="table-wrap">
        <EmployeeTable employees={filtered} onEdit={handleEdit} onDelete={handleDelete} />
      </div>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>{formValues.id ? "Edit Employee" : "Add Employee"}</h2>
            <EmployeeForm values={formValues} onChange={handleChange} onSubmit={handleSave} />
            <div className="modal-actions">
              <button type="button" onClick={() => setIsModalOpen(false)} className="btn btn-secondary">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmployeesPage;
