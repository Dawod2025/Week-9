import { useState } from 'react';

export default function AddEmp() {
  const [feedback, setFeedback] = useState(null);
  const [pending, setPending] = useState(false);

  async function addEmployee(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const employee = {
      name: values.get('name').trim(),
      age: Number(values.get('age')),
      gender: values.get('gender').trim(),
      salary: Number(values.get('salary'))
    };

    setPending(true);
    setFeedback(null);
    try {
      const response = await fetch('/api/persons', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(employee)
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Could not add the employee.');
      form.reset();
      setFeedback({ text: 'Employee added successfully. ' + data.name + ' is now in the employee list.' });
    } catch (error) {
      setFeedback({ text: error.message, error: true });
    } finally {
      setPending(false);
    }
  }

  return (
    <section className="panel" aria-labelledby="add-heading">
      <h2 id="add-heading">Add Employee</h2>
      <form onSubmit={addEmployee}>
        <label>Name<input name="name" required /></label>
        <label>Age<input name="age" type="number" min="0" step="1" required /></label>
        <label>Gender<input name="gender" required /></label>
        <label>Salary (£)<input name="salary" type="number" min="0" step="0.01" required /></label>
        <button type="submit" disabled={pending}>{pending ? 'Adding…' : 'Add Employee'}</button>
      </form>
      {feedback && <p className={feedback.error ? 'error' : 'success'} role={feedback.error ? 'alert' : 'status'}>{feedback.text}</p>}
    </section>
  );
}
