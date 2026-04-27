/**
 * server ko start karna 
 * database se connect karna
 */
require('dotenv').config();
const app=require('./src/app');
const connectToDb=require('./src/config/database');


// database se connect karna
connectToDb();


const PORT = process.env.PORT || 3000;
app.listen(PORT,()=>{
    console.log(`server is running on port ${PORT}`);
})
