const express = require('express');
const mongoose = require('mongoose');

const app = express();
const port = process.env.PORT || 5000;
const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/';

app.use(express.json());

const personSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  age: { type: Number, required: true, min: 0, validate: Number.isInteger },
  gender: { type: String, required: true, trim: true },
  salary: { type: Number, required: true, min: 0 }
});

const Person = mongoose.model('Person', personSchema, 'personCollection');
const employees = '/api/persons';

app.post(employees, async (req, res) => {
  const { name, age, gender, salary } = req.body;
  const person = await Person.create({ name, age, gender, salary });
  res.status(201).json(person);
});

app.get(employees, async (_req, res) => {
  const people = await Person.find().sort({ salary: 1, name: 1 }).select('name age gender salary');
  res.json(people);
});

app.get(employees + '/count', async (_req, res) => {
  const totalDocuments = await Person.countDocuments();
  res.json({ totalDocuments });
});

app.put(employees + '/update-salary', async (req, res) => {
  const { gender, salary } = req.body;
  if (typeof gender !== 'string' || !gender.trim() ||
      typeof salary !== 'number' || !Number.isFinite(salary) || salary < 0) {
    return res.status(400).json({ message: 'Enter a gender and a valid non-negative salary.' });
  }

  const trimmedGender = gender.trim();
  const result = await Person.updateMany(
    { gender: trimmedGender },
    { $set: { salary } },
    { runValidators: true, collation: { locale: 'en', strength: 2 } }
  );
  res.json({ matchedCount: result.matchedCount, modifiedCount: result.modifiedCount });
});

app.use((error, _req, res, _next) => {
  const invalid = error.status === 400 || error instanceof mongoose.Error.ValidationError;
  if (!invalid) console.error(error);
  res.status(invalid ? 400 : 500).json({
    message: invalid ? error.message : 'The server could not complete the request.'
  });
});

mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 5000 })
  .then(() => {
    app.listen(port, '127.0.0.1', () => console.log('Employee API running on port ' + port));
  })
  .catch(error => {
    console.error('Could not start the employee API:', error.message);
    process.exitCode = 1;
  });
