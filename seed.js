import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "./config/db.js";
import User from "./models/user.js";
dotenv.config();
connectDB();
const users = [
  {
    username: "admin",
    password: "admin123",
    email: "admin@test.com",
  },
  {
    username: "john",
    password: "john123",
    email: "john@test.com",
  },
  {
    username: "alice",
    password: "alice123",
    email: "alice@test.com",
  },
  {
    username: "hacker",
    password: "password",
    email: "hacker@test.com",
  },
];
const seedData = async () => {
  try {
    await User.deleteMany();
    await User.insertMany(users);
    console.log("Users Seeded Successfully");
    mongoose.connection.close();
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};
seedData();