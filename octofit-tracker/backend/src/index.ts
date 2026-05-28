import express from 'express'
import mongoose from 'mongoose'

const app = express()
const port = Number(process.env.PORT ?? 8000)
const mongoUri = process.env.MONGODB_URI ?? 'mongodb://127.0.0.1:27017/octofit-tracker'

app.use(express.json())

app.get('/', (_req, res) => {
  res.json({ message: 'OctoFit Tracker backend is running', port, mongoUri })
})

mongoose.set('strictQuery', true)
mongoose
  .connect(mongoUri)
  .then(() => {
    console.log('Connected to MongoDB:', mongoUri)
    app.listen(port, () => {
      console.log(`Backend listening at http://localhost:${port}`)
    })
  })
  .catch((error) => {
    console.error('MongoDB connection error:', error)
    process.exit(1)
  })
