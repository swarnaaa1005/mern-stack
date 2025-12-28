// const messenger=require('./Greetings');
// messenger.printer('Swarnna')
// console.log("Hello from the server")

// const os=require('node:os');
// console.log(`The current working directory is ${os.homedir()}`)
// console.log('The platform is ', os.platform());

// console.log(__dirname)
// console.log(__filename)

const express = require('express')
const productRouter=require('./routes/productRoutes')
const app = express()
const port = 3000

app.use(express.json())
app.use('/products',productRouter)

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
