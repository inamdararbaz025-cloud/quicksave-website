const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "QuickSave Backend is Running!",
    status: "success"
  });
});

app.get("/health", (req, res) => {
  res.json({ status: "OK" });
});

const PORT = process.env.PORT || 3000;
app.get("/pinterest-test", async (req, res) => {
  const token = process.env.PINTEREST_ACCESS_TOKEN;

  if (!token) {
    return res.status(500).json({ error: "Pinterest token missing" });
  }

  try {
    const response = await fetch("https://api.pinterest.com/v5/user_account", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    const data = await response.json();
    res.status(response.status).json(data);
  } catch (error) {
    res.status(500).json({ error: "Pinterest API connection failed" });
  }
});
app.listen(PORT, () => {
  console.log(`QuickSave running on port ${PORT}`);
});
