const express = require('express');
require("dotenv").config();
const connectDB = require("./config/db")

const contactRoutes = require('./Routes/contact')
const eventRoutes = require('./Routes/event')
const galleryRoutes = require('./Routes/gallery')
const noticeRoutes = require('./Routes/notice')
const teacherRoutes = require('./Routes/teacher')
const authRoutes = require('./Routes/auth')






const morgan = require('morgan');
const cors = require('cors');

const app = express();
connectDB()
const PORT = process.env.PORT;





app.use(morgan("dev"));
app.use(cors());
app.use(express.json())


app.use("/api/contact", contactRoutes);
app.use("/api/event",eventRoutes)
app.use("/api/gallery",galleryRoutes)
app.use("/api/notice",noticeRoutes)
app.use("/api/teacher",teacherRoutes)
app.use("/api/auth",authRoutes)



app.listen(PORT, ()=>{
    console.log("Server is conncected ",PORT);
})

