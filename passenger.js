const next = require("next");
const express = require("express");
const { parse } = require("url");

const dev = process.env.NODE_ENV !== "production";
const hostname = process.env.HOST || "0.0.0.0";
const port = parseInt(process.env.PORT || "3000", 10);

const nextApp = next({ dev, hostname, port });
const handle = nextApp.getRequestHandler();
const app = express();

nextApp.prepare().then(() => {
  app.all("*", (req, res) => {
    const parsedUrl = parse(req.url, true);
    handle(req, res, parsedUrl);
  });
}).catch((err) => {
  console.error("Next prepare error", err);
});

module.exports = app;
