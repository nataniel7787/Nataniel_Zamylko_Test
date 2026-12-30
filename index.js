const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

app.get('/', (req, res) => {
  res.send('Serwer Nataniel Zamyłko działa');
});

app.listen(PORT, () => {
  console.log(`Nasłuchiwanie na http://localhost:${PORT}`);
});
