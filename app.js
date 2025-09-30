import express from "express";
import employees from "#db/employees";

const app = express();

app.get("/", (req, res, next) => {
  res.send("Hello employees!");
});

app.get("/employees", (req, res, next) => {
  res.json(employees);
});

let lastIndex = null;
app.get("/employees/random", (req, res, next) => {
  let index = Math.floor(Math.random() * employees.length);

  if (index === lastIndex && employees.length > 1) {
    index = Math.floor(Math.random() * employees.length);
  }

  lastIndex = index;

  const chosen = employees[index];
  res.json(chosen);
});

app.get("/employees/:id", (req, res, next) => {
  const id = Number(req.params.id);
  const employee = employees.find((e) => e.id === id);

  if (!employee) {
    res.status(404).send(`No employee found with id ${id}`);
  }

  res.json(employee);
});

export default app;
