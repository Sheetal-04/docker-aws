import express from 'express'
import { createServer } from 'http' // As express doesn't support WebSockets natively, we need to create an HTTP server
import { Server } from 'socket.io'
import { YSocketIO } from 'y-socket.io/dist/server'

const app = express()
app.use(express.static('public')) // Serve static files from the 'public' directory
const httpServer = createServer(app) // Create an HTTP server


const io = new Server(httpServer, {
    cors: {
        origin: '*', // Allow all origins for simplicity, adjust as needed for production
        methods: ['GET', 'POST']
    }
})
const ySocketIO = new YSocketIO(io)
ySocketIO.initialize()

/**
 * @readonly Health check endpoints
 */
// app.get('/', (req, res) => {
//     res.status(200).json({
//         message: 'Hello from the backend!',
//         success: true
//     })
// })
app.get('/health', (req, res) => {
    res.status(200).json({
        message: 'Ok!',
        success: true
    })
})
httpServer.listen(4000, () => {
    console.log('Server is running on port 4000')
})