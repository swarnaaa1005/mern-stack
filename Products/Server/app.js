const express=require('express')
const mongoose=require('mongoose')
const app=express()
require('dotenv').config()
const port=process.env.PORT
const productRouter=require('./routes/productRoutes')

//const express = require('express')
//const productRouter=require('./routes/productRoutes')
//const app = express()
//const port = 3000
//app.use(express.json())
//localhost:3000/products
//app.use('/products',productRouter)
//localhost:3000
app.use(express.json())
app.use('/products',productRouter)
async function main(){
    await mongoose.connect(process.env.MONGODBURL)
}
main().then(()=>console.log("DB connected...")).catch(err=>console.log(err))
app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${process.env.PORT}`)
})
