import express from "express"
import connectDb from "./connectionDB.js";
import userrouter from './routes/userRoutes.js'
import adminrouter from "./routes/adminRoutes.js"
import productRouter from "./routes/productRoutes.js";
import cartrouter from "./routes/cartRoutes.js"
import orderrouter from "./routes/orderRoutes.js"
import session from "express-session"
const app = express()
app.use(express.json())
app.get('/', (req, res) => {
    res.send("server created successfully");

})
connectDb()
app.use(
    session({
        secret: "mySecretKey",
        resave: false,
        saveUninitialized: false,
        cookie: {
            httpOnly: true,
            maxAge: 1000 * 60 * 60,
        }
    })
)
app.use("/user", userrouter);
app.use("/admin", adminrouter)
app.use("/", productRouter);
app.use("/userCart", cartrouter)
app.use("/order", orderrouter)


const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server created at http://localhost:${PORT}`);

})