import express from "express";
import bookRoutes from "./routes/bookRoutes.js";
import "dotenv/config";
import cors from "cors";
const app = express();
const PORT = 5001;

app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);
app.use(express.json());
app.use("/books", bookRoutes);

app.listen(PORT, () => {
  console.log(`BookTunes server running on port ${PORT}`);
});
