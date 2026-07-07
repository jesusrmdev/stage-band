import express from 'express'
import cors from 'cors'
import authRoutes from './routes/auth'
import bandRoutes from './routes/band'
import rehearsalRoutes from './routes/rehearsal'
import gigRoutes from './routes/gig'
import songRoutes from './routes/song'
import memberRoutes from './routes/member'
import invitationRoutes from './routes/invitation'
import setlistRoutes from './routes/setlist'
import toolRoutes from './routes/tool'

const app = express()
const port = process.env.PORT || 3001

app.use(cors({ origin: ['http://localhost:5173', 'http://127.0.0.1:5173'] }))
app.use(express.json())

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' })
})

app.use('/api/auth', authRoutes)
app.use('/api/bands', bandRoutes)
app.use('/api/bands/:bandId/rehearsals', rehearsalRoutes)
app.use('/api/bands/:bandId/gigs', gigRoutes)
app.use('/api/bands/:bandId/songs', songRoutes)
app.use('/api/bands/:bandId/members', memberRoutes)
app.use('/api/invitations', invitationRoutes)
app.use('/api/bands/:bandId/setlists', setlistRoutes)
app.use('/api/bands/:bandId/tools', toolRoutes)

app.listen(port, () => {
  console.log(`StageBand API running on port ${port}`)
})
