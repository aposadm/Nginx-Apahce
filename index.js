const express = require('express')
const cors = require('cors')
const mysql = require('mysql2');
const app = express()
require('dotenv').config()

app.use(cors())

const connection = mysql.createConnection(process.env.DATABASE_URL)

app.get('/', (req,res) => {
    res.send('Hello world')
})

app.get('/contents', (req,res) => {
    connection.query(
        'SELECT * FROM contents',
        function(err, results, fields) {
            res.send(results)
        }
    )

})

app.listen(process.env.PORT | 3000)
// connection.end()