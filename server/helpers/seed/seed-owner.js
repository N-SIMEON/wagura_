const mongoose = require("mongoose");
const Product = require("../../models/Product"); 

const MONGO_URL = "mongodb+srv://bruce:bruce@cluster0.exmgv.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

const OWNER_ID = "681068ed03042d2f90ecd1f2";

async function seedOwner() {
  try {
    await mongoose.connect(MONGO_URL);
    console.log("Connected to DB");

    const result = await Product.updateMany(
      {}, 
      { $set: { owner: OWNER_ID } }
    );

    console.log(`Updated ${result.modifiedCount} products`);
    process.exit(0);
  } catch (err) {
    console.error("Error:", err);
    process.exit(1);
  }
}

seedOwner();
