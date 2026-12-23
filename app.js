const express = require('express');
const profileRoutes = require('./routes/profileRoutes');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use('/api/profiles', profileRoutes);

app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Malformed JSON' });
  }
  if (err.status >= 400 && err.status < 500) {
    return res.status(400).json({ error: 'Invalid request' });
  }
  return res.status(500).json({ error: 'Internal server error' });
});

if (require.main === module) {
  app.listen(PORT, () => console.log('Portfolio API listening at http://localhost:' + PORT));
}

module.exports = app;
