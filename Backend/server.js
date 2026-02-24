const express = require("express");
const fetch = require("node-fetch");
const cors = require("cors");

const app = express();
app.use(cors());

app.get("/menu", async (req, res) => {
    // res.json({ status: "SERVER OK" });
    console.log("hiii");
    

  try {
    const swiggyRes = await fetch(
      "https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=19.07480&lng=72.88560&restaurantId=452635",
      {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
          "Accept": "application/json",
          "Accept-Language": "en-US,en;q=0.9",
          "Referer": "https://www.swiggy.com/",
          "Origin": "https://www.swiggy.com"
        }
      }
    );

    const data = await swiggyRes.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch menu" });
  }
});

app.listen(5002, () => {
  console.log("Server running on port 5000");
});