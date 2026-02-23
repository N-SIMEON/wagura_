const express = require("express");
const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const authRouter = require("./routes/auth/auth-routes");
const adminProductsRouter = require("./routes/admin/products-routes");
const adminOrderRouter = require("./routes/admin/order-routes");

const shopProductsRouter = require("./routes/shop/products-routes");
const shopCartRouter = require("./routes/shop/cart-routes");
const shopAddressRouter = require("./routes/shop/address-routes");
const shopOrderRouter = require("./routes/shop/order-routes");
const shopSearchRouter = require("./routes/shop/search-routes");
const shopReviewRouter = require("./routes/shop/review-routes");
const  prerender = require("prerender-node");
const http = require("http");
const { Server } = require("socket.io");

const commonFeatureRouter = require("./routes/common/feature-routes");

//create a database connection -> u can also
//create a separate file for this and then import/use that file here

mongoose
  .connect("mongodb+srv://bruce:bruce@cluster0.exmgv.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0",
  // { useNewUrlParser: true, useUnifiedTopology: true }
  )
  .then(() => console.log("MongoDB connected"))
  .catch((error) => console.log("e",error));

const app = express();
const PORT = process.env.PORT || 5000;


app.use(
  prerender
    .set("prerenderToken", "mmRdKt1UpvXXmjNLnb8y")
    .whitelisted([".*"]) // allow all URLs
); //rediger,sourligneur,trombone,post-it,consacre,diapostive,les delai,fiable,prevoir,marmotte,je suis ko,grasse mat'

app.use(cookieParser());
app.use(
  cors({
    // origin: "http://localhost:5173",
    origin:["http://localhost:5173","https://wagura-r2yb.vercel.app"],
    // origin: "https://wagura-r2yb.vercel.app",
    methods: ["GET", "POST", "DELETE", "PUT"],
    allowedHeaders: [
      "Content-Type",
      "Authorization",
      "Cache-Control",
      "Expires",
      "Pragma",
    ],
    credentials: true,
  })
);
require("dotenv").config();
app.get("/",(req,res) => {
  res.send("You're welcome!") 
})
app.use(express.json());
app.use("/api/auth", authRouter);
app.use("/api/admin/products", adminProductsRouter);
app.use("/api/admin/orders", adminOrderRouter);

app.use("/api/shop/products", shopProductsRouter);
app.use("/api/shop/cart", shopCartRouter);
app.use("/api/shop/address", shopAddressRouter);
app.use("/api/shop/order", shopOrderRouter);
app.use("/api/shop/search", shopSearchRouter);
app.use("/api/shop/review", shopReviewRouter);

app.use("/api/common/feature", commonFeatureRouter);
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: ["http://localhost:5173", "https://wagura-r2yb.vercel.app"], // adjust as needed
    methods: ["GET", "POST"],
    credentials: true,
  },
  transports: ["websocket", "polling"],
});
app.set("io", io);

io.on("connection",(socket) => {
  console.log("Socket connected:", socket.id); 
  socket.on("disconnect", () => {
    console.log("Socket disconnected:", socket.id);
  });
})
server.listen(PORT, () => console.log(`Server is now running on port ${PORT}`));
