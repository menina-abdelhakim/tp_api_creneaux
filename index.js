import express from 'express';

const app = express();
const PORT = 3000;

app.use(express.json());

// Route de test
app.get("/", (req,res) => {
    res.status(200).json({message: "API de réservation prête"});
});

app.listen(PORT, () =>{
    console.log(`Server running at http://localhost:${PORT}`);
});