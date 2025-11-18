import express from "express";
import { Client, middleware } from "@line/bot-sdk";
import dotenv from "dotenv";
dotenv.config();

const app = express();  // ✅ ← これ1回でOK

const config = {
  channelAccessToken: process.env.CHANNEL_ACCESS_TOKEN,
  channelSecret: process.env.CHANNEL_SECRET,
};

const client = new Client(config);

app.get("/", (req, res) => {
  res.send("LINE Bot is running!");
});

app.listen(process.env.PORT || 3000, () => {
  console.log("Server is running on port 3000");
});
