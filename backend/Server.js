import express from 'express';
import cors from 'cors';
import { connectWithDB } from './config/DB.js';
import dotenv from "dotenv";
import router from './routes/Task.route.js';

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use('/api/task', router);

app.use((err, req, res, next) => {
    const statusCode = err.statusCode || 500;
    const message = err.message || "Internal Server Error";
    return res.status(statusCode).json({ success: false, message, statusCode })
})

// const jwtPassword = "Radhe@Radhe";
// const ALL_USERS = [
//     {
//         username: "harkirat@gmail.com",
//         password: "123",
//         name: "harkirat singh",
//     },
//     {
//         username: "raman@gmail.com",
//         password: "123321",
//         name: "Raman singh",
//     },
//     {
//         username: "priya@gmail.com",
//         password: "123321",
//         name: "Priya kumari",
//     },
// ];

// const userExists = (userName, password) => {
//     return ALL_USERS.find((item) => item.username === userName && item.password === password)
// }

// app.post("/signin", function (req, res) {
//     const username = req.body.username || "";
//     const password = req.body.password || "";

//     if (!userExists(username, password)) {
//         return res.status(403).json({
//             msg: "User doesnt exist in our in memory db"
//         });
//     }

//     const token = jwt.sign({ username: username }, jwtPassword);
//     return res.json({
//         token
//     })

// })

// app.get('/user', function (req, res) {
//     const token = req.headers.authorization;

//     try {
//         if (!token) {
//             return res.status(403).json({
//                 msg: "Invalid token"
//             })
//         }

//         const decode = jwt.verify(token, jwtPassword);
//         const userName = decode.username;

//         const getAllUser = ALL_USERS.filter((item) => item.username != userName);

//         return res.json({
//             getAllUser
//         })

//     } catch (error) {
//         return res.status(403).json({
//             msg: "Invalid token"
//         })
//     }
// })

app.listen(PORT, () => {
    connectWithDB();
    console.log(`Server listen at port ${PORT}`)
})