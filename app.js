const express = require('express');
const app = express();

// Port will come from environment in ECS, or default to 3000 locally
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('Hello from Microservice');
});

app.listen(port, () => {
  console.log(`Microservice running on port ${port}`);
});

