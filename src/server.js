import 'dotenv/config'
import express from 'express'
import cors from 'cors'

const app = express()
const PORT = process.env.PORT || 3000

app.use(cors())
app.use(express.json())

app.get('/api/health', (_req, res) => {
  res.status(200).json({
    status: 'ok',
    service: 'GardenFlow API',
    timestamp: new Date().toISOString(),
  })
})

app.listen(PORT, () => {
  console.log(`GardenFlow backend radi na http://localhost:${PORT}`)
})
