import express from "express";
import { prisma } from "./prisma/db";

const app = express();

app.use(express.json());

app.get("/users", async (req, res) => {
  const users = await prisma.user.findMany();
  res.json({
    users
  });
});

app.post("/user", async (req, res) => {
  const { email, username, password } = req.body;
  const user = await prisma.user.create({
    data: { email, username, password }
  });
  res.json({
    message: "you have successfully registered",
    user
  });
});

app.listen(3000);
