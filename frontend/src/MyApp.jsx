import { NavLink, Route, Routes } from 'react-router-dom';
import AddEmp from './AddEmp.jsx';
import EmpList from './EmpList.jsx';
import EmpUpdate from './EmpUpdate.jsx';
import EmployeeCount from './EmployeeCount.jsx';

export default function MyApp() {
  return (
    <>
      <header>
        <div className="container">
          <h1>Employee Management System</h1>
          <nav aria-label="Employee pages">
            <NavLink to="/" end>Employee List</NavLink>
            <NavLink to="/add">Add Employee</NavLink>
            <NavLink to="/update">Update Employee</NavLink>
            <NavLink to="/count">Employee Count</NavLink>
          </nav>
        </div>
      </header>
      <main className="container">
        <Routes>
          <Route path="/" element={<EmpList />} />
          <Route path="/add" element={<AddEmp />} />
          <Route path="/update" element={<EmpUpdate />} />
          <Route path="/count" element={<EmployeeCount />} />
          <Route path="*" element={<p>Page not found. Open a page from the menu above.</p>} />
        </Routes>
      </main>
    </>
  );
}
