import express from "express";
import { getEmployee, getEmployees, getRandomEmployee } from "#db/employees";

const app = express();
export default app;

import employeesRouter from "#api/employees-router";

app.use(express.json());

app.use("/employees", employeesRouter);

app.get("/", (req, res) => {
  res.send("Hello employees!");
});

/** I need a catch-all error-handling middleware that sends status 500 for uncaught errors */
app.use((err, req, res, next) => {
  res.status(500).send("Sorry! Something went wrong :(");
});
