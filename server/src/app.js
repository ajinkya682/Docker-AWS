import express from "express";
import cors from "cors";

const app = express();

app.use(express.static("public"));

app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
  }),
);

app.get("/user", (req, res) => {
  res.send({
    user: "John Doe",
    mobile: "1234567890",
    email: "john@doe.com",
  });
});

// Keep this LAST
app.get("/*name", (req, res) => {
  res.sendFile("index.html", { root: "public" });
});

app.get("/helth", (req, res) => {
  res.send("OK");
});

export default app;
