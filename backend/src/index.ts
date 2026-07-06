import express from 'express'
import cors from 'cors'
import authRoutes from './routes/auth'

const app = express()
const port = process.env.PORT || 3001

app.use(cors({ origin: ['http://localhost:5173', 'http://127.0.0.1:5173'] }))
app.use(express.json())

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' })
})

app.use('/api/auth', authRoutes)

app.listen(port, () => {
  console.log(`StageBand API running on port ${port}`)
})
