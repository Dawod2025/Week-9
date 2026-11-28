import { useState } from 'react';

export default function EmpUpdate() {
  const [feedback, setFeedback] = useState(null);
  const [pending, setPending] = useState(false);

  async function updateSalaries(event) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const update = {
      gender: values.get('gender').trim(),
      salary: Number(values.get('salary'))
    };

    setPending(true);
    setFeedback(null);
    try {
      const response = await fetch('/api/persons/update-salary', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(update)
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Could not update salaries.');
      setFeedback({
        text: 'Matched ' + data.matchedCount + ' record(s). Updated ' + data.modifiedCount + ' record(s).'
      });
    } catch (error) {
      setFeedback({ text: error.message, error: true });
    } finally {
      setPending(false);
    }
  }

  return (
    <section className="panel" aria-labelledby="update-heading">
      <h2 id="update-heading">Update Employee Salaries</h2>
      <p>Set a new salary for every employee with the selected gender.</p>
      <form onSubmit={updateSalaries}>
        <label>Gender<input name="gender" required /></label>
        <label>New salary (£)<input name="salary" type="number" min="0" step="0.01" required /></label>
        <button type="submit" disabled={pending}>{pending ? 'Updating…' : 'Update Salaries'}</button>
      </form>
      {feedback && <p className={feedback.error ? 'error' : 'success'} role={feedback.error ? 'alert' : 'status'}>{feedback.text}</p>}
    </section>
  );
}
