import express, {type Request, type Response} from 'express'
const app = express();
const port = 5000
import dotenv from 'dotenv'
dotenv.config()
import cors from 'cors'
import router from './routes/authRoutes.js';




app.use(cors({
    origin:'http://localhost:3000'
}))
app.use(express.json())
app.use('/v1',router)

app.get('/',async(req:Request,res:Response)=>{
res.status(200).send('hello')
})

app.listen(port,()=>{
    console.log(`App is running on ${port}`)
})

