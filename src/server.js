import express from 'express'
import { router } from './routes/route.shorten.js'
import cors from 'cors'
import dotenv from 'dotenv'

dotenv.config()
const PORT = process.env.PORT;
const app = express();

app.use(cors())
app.use(express.json())
app.use('/api', router)

app.listen(PORT, () => console.info(`server ready in port ${PORT}`));