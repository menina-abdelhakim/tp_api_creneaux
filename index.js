import express from 'express';
import authRoutes from './routes/auth.routes.js';
import slotRoutes from './routes/slot.routes.js';

const app = express();
const PORT = 3000;

app.use(express.json());

app.use("/auth", authRoutes);
app.use("/slots", slotRoutes);

app.use((req, res) => {
   res.status(404).json({ message: "Route introuvable" });
 });

app.listen(PORT, () =>{
    console.log(`Server running at http://localhost:${PORT}`);
});