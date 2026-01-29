import express from "express";
import mongoose from "mongoose";
import bookRoutes from "./routes/bookRoutes.js";

const app = express();

app.use(express.json());

mongoose
  .connect("mongodb://127.0.0.1:27017/library-management")
  .then(() => {
    console.log("MongoDB connected");
  })
  .catch((err) => console.error(err));

app.use("/books", bookRoutes);

app.get("/", (req, res) => res.redirect("/books"));

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
