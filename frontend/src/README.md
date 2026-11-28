# Week 9 Employee Management System

This lab has four React pages: Employee List, Add Employee, Update Employee and Employee Count. React calls the Express REST API with Fetch. Express uses Mongoose to read and write employee records in MongoDB.

## Run in VS Code

Use Node.js 22.12 or later. Open the extracted `ReactApp` folder in VS Code.

1. Start your local MongoDB server on port 27017. For MongoDB Atlas, copy `backend/.env.example` to `backend/.env` and set your own `MONGO_URI`. Keep the backend on port 5000 for the included Vite proxy.
2. In a terminal opened at the project root, run:

   ```sh
   cd backend
   npm install
   npm start
   ```

3. Open another terminal at the project root and run:

   ```sh
   cd frontend
   npm install
   npm run dev
   ```

4. Open the local URL shown by Vite, usually `http://localhost:5173`.

## Capture the four screenshots

Use the sandbox database `week9_employee_lab` or a dedicated Atlas database and enter fictional test data. Take screenshots after you see these results.

| Page | What to show |
| --- | --- |
| Add Employee | Enter a name, age, gender and salary. Submit and capture the success notice. |
| Update Employee | Enter a gender already present in the list and a different salary. Capture the matched and updated counts. |
| Employee List | Capture the saved rows with the updated salaries. |
| Employee Count | Capture the total and check that it equals the number of records. |

The code for the portfolio component is at `frontend/src/EmployeeCount.jsx`. See `portfolio/Week9_Portfolio.md` for the short written explanation. Live screenshots still need to be captured because this environment blocked the local MongoDB and Express listener ports.
