import express from 'express'
import { router } from './routes/route.shorten.js'
import cors  from 'cors'

const PORT = 3000;
const app = express();

app.use(cors())
app.use(express.json())
app.use('/api', router)

app.listen(PORT, () => console.info(`server ready in port ${PORT}`));