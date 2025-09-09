import express from "express";
import bodyParser from "body-parser";
import { dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));

const app = express();
const port = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

// Middleware only for POST /submit
function bandNameGenerator(req, res, next) {
  const street = req.body.street;
  const pet = req.body.pet;

  // Add some fun adjectives
  const adjectives = ["Rocking", "Mighty", "Electric", "Groovy", "Wild", "Funky"];
  const randomAdj = adjectives[Math.floor(Math.random() * adjectives.length)];

  req.bandName = `${randomAdj} ${street}${pet}`;
  next();
}

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/public/index.html");
});

app.post("/submit", bandNameGenerator, (req, res) => {
  res.send(`
    <html>
      <head>
        <title>Your Band Name</title>
        <style>
          body { 
            font-family: Arial, sans-serif; 
            text-align: center; 
            margin-top: 100px; 
            background: linear-gradient(120deg, #f6d365, #fda085);
            color: #333;
          }
          h1 { font-size: 2.5em; margin-bottom: 20px; }
          h2 { font-size: 2em; color: #222; }
          a { display: inline-block; margin-top: 30px; text-decoration: none; color: #fff; background: #333; padding: 10px 20px; border-radius: 8px; }
          a:hover { background: #555; }
        </style>
      </head>
      <body>
        <h1>Your Band Name is:</h1>
        <h2>${req.bandName} ✌️</h2>
        <a href="/">Generate Another</a>
      </body>
    </html>
  `);
});

app.listen(port, () => {
  console.log(`🎸 Band Name Generator running at http://localhost:${port}`);
});
