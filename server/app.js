import express from "express";
import connectDB from "./config/db.js";
import noteRoutes from "./routers/noteRouters.js";

const app = express();
connectDB();
app.use(express.json());
app.use("/api/notes", noteRoutes);

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
