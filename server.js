import app from './app.js';
import { config } from './src/config/app.config.js';

app.listen(config.port, (err) => {
  if (err) {
    console.error(`Gagal menjalankan server di port ${config.port}:`, err.message);
    process.exit(1);
  }
  console.log(`Server berjalan di http://localhost:${config.port}`);
});