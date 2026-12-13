import express from "express";
import bookRoutes from "./routes/bookRoutes.js";
import "dotenv/config";
const app = express();
const PORT = 5001;

app.use(express.json());
app.use("/books", bookRoutes);

app.listen(PORT, () => {
  console.log(`BookTunes server running on port ${PORT}`);
});
