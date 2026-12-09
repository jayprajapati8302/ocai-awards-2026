import 'dotenv/config';
export const env={port:Number(process.env.PORT||5000),mongoUri:process.env.MONGO_URI||'mongodb://127.0.0.1:27017/ocai_awards',jwtSecret:process.env.JWT_SECRET||'development-secret',jwtExpiresIn:process.env.JWT_EXPIRES_IN||'1d',clientUrl:process.env.CLIENT_URL||'http://localhost:5173'};
