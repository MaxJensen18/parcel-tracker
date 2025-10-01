const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.static('public'));

app.get('/api/track', (req, res) => {
  const parcelId = req.query.parcelId;

  // Simuleret pakkestatus
  const statuses = [
    'Sorteret i København',
    'Under transport til Malmø',
    'Ankommet til terminal',
    'Udleveret til bud',
    'Leveret'
  ];

  if (!parcelId || parcelId.length < 3) {
    return res.status(400).json({ error: 'Ugyldigt trackingnummer' });
  }

  // Simuleret svar
  const response = {
    parcelId,
    status: statuses[Math.floor(Math.random() * statuses.length)],
    lastUpdated: new Date().toISOString()
  };

  res.json(response);
});

app.listen(PORT, () => {
  console.log(`Server kører på http://localhost:${PORT}`);
});

