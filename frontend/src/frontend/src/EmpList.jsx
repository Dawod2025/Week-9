import { useEffect, useState } from 'react';

const currency = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' });

export default function EmpList() {
  const [employees, setEmployees] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/persons', { signal: controller.signal })
      .then(response => {
        if (!response.ok) throw new Error('Could not load the employee list.');
        return response.json();
      })
      .then(setEmployees)
      .catch(requestError => {
        if (!controller.signal.aborted) setError(requestError.message);
      });
    return () => controller.abort();
  }, []);

  return (
    <section className="panel" aria-labelledby="list-heading">
      <h2 id="list-heading">Employee List</h2>
      {error ? <p className="error" role="alert">{error}</p> :
        employees === null ? <p role="status">Loading employees…</p> :
          employees.length === 0 ? <p>No employees yet. Use Add Employee to create a record.</p> : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr><th scope="col">Name</th><th scope="col">Age</th><th scope="col">Gender</th><th scope="col">Salary</th></tr>
                </thead>
                <tbody>
                  {employees.map(employee => (
                    <tr key={employee._id}>
                      <td>{employee.name}</td>
                      <td>{employee.age}</td>
                      <td>{employee.gender}</td>
                      <td>{employee.salary == null ? '—' : currency.format(employee.salary)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
    </section>
  );
}
