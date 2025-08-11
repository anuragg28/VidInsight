import express from "express"
import mongoose from "mongoose"
import videoRoutes from "./routes/videoRoutes.js"
import cors from 'cors';



const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());
app.use(cors());

// Database connection
mongoose.connect('mongodb://localhost:27017/vidinsight', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.error('MongoDB connection error:', err));

// Routes
app.use('/api/videos', videoRoutes);



app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});