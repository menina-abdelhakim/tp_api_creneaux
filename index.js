import express from 'express';
import authRoutes from './routes/auth.routes.js';

const app = express();
const PORT = 3000;

app.use(express.json());


app.use("/auth", authRoutes);

app.listen(PORT, () =>{
    console.log(`Server running at http://localhost:${PORT}`);
});


// "token": "1ec93ebf-92fb-4f29-a0d2-7f89e3416822"