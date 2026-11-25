import express from 'express';
const app = express();
const port = 5000;
import dotenv from 'dotenv';
dotenv.config();
import cors from 'cors';
app.use(cors({
    origin: 'http://localhost:5000'
}));
app.use(express.json());
app.get('/', (req, res) => {
    res.status(200).send('Hello');
});
app.listen(port, () => {
    console.log(`App is running on ${port}`);
});
//21:00
