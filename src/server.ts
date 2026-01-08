import app from './app';
import dotenv from 'dotenv';

dotenv.config();

const PORT = process.env.PORT || 3000;

if (!process.env.WEATHER_API_KEY) {
  console.error("Missing WEATHER_API_KEY in environment variables");
  process.exit(1);
}

if (!process.env.APP_API_KEY) {
  console.error("Missing APP_API_KEY in environment variables");
  process.exit(1);
}

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
