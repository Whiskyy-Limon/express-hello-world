const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (_req, res) => res.send('Hello World from Render + Express!'));
app.listen(PORT, () => console.log(`Listening on port ${PORT}`));
