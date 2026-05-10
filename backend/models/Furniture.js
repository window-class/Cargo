//Furniture (FurnitureId (PK), FurnitureName, FurnitureOwnerName)
import mongoose from "mongoose";
const furnitureSchema = new mongoose.Schema({
    FurnitureId:{type: String, unique: true, required: true},
    FurnitureName:{type: String, required: true},
    FurnitureOwnerName:{type: String, required: true}
})

const Furniture = mongoose.model("Furniture", furnitureSchema);
export default Furniture;