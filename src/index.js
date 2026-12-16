const app = require('./app.js');
const dotenv = require('dotenv');

dotenv.config();

const PORT = process.env.PORT || 3000;

// Untuk development lokal
if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`Access it at http://localhost:${PORT}`);
  });
}

// Export untuk Vercel
module.exports = app;