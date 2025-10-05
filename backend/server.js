const express = require('express');
const cors = require('cors');

// const connectToMongoDB = require('./config/db')
const Urlrouter = require('./routes/urlRoute') // chang name of variable
const PORT = process.env.PORT || 8080;

const server = express();
server.use(cors())
server.use(express.json());

// connectToMongoDB();

// Route registration for all /projects routes
server.use('/url', Urlrouter);

// root route endpoint
server.get('/', (req, res) => {
    res.send("Root endpoint!");
});

server.listen(PORT, () => {
    console.log(`backend server listening on port ${PORT}`);
})

// Default catch all error handler
server.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('Something broke!');
});

process.on('SIGINT', () => {
    console.log("SIGINT");
    mongoose.disconnect();
    console.log("TERMINATED");
});