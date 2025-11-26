const express =require("express")
const mongoose =require("mongoose")
const cors =require("cors")

const messageRoutes = require('./routes/messageRoutes');

const app =express();
app.use(cors());
app.use(express.json());
app.use('/api/messages', messageRoutes);

mongoose.connect('mongodb://localhost:27017/contactSystem')
.then(() => console.log('DB connected'))
.catch(err => console.log(err));

const PORT =5000;
app.listen(PORT ,() => console.log(`Server running on port ${PORT}`))