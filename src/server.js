import express from 'express'

const PORT = 8080;
const app = express();


app.listen(() => console.info(`server ready in port ${PORT}`));