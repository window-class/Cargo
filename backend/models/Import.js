//Import (FurnitureId (FK), ImportDate, Quantity) 
import mongoose from "mongoose";
const importSchema = new mongoose.Schema({
    FurnitureId:{type: mongoose.Schema.Types.ObjectId, ref:"Furniture", required: true},
    ImportDate:{type: String, required: true},
    ImportQuantity:{type: String, required: true}
})

const Import = mongoose.model("Import", importSchema);
export default Import;

