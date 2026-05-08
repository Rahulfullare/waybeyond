const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");


dotenv.config();

const authRoutes = require("./routes/authRoutes");
const noteRoutes = require("./routes/noteRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/notes", noteRoutes);

mongoose.connect(process.env.MONGO_URI).then(() => {
     console.log.apply("MongoDb Connected");
     app.listen(process.env.PORT, ()=>{
            console.log(`server running on port  ${process.env.PORT}`)
     });
})
.catch(err => console.log(err));

