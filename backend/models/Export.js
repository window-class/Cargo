//Export (FurnitureId (FK), ExportDate, ExportQuantity)
import mongoose from "mongoose";
const exportSchema = new mongoose.Schema({
    FurnitureId:{type: mongoose.Schema.Types.ObjectId, ref:"Furniture", required: true},
    ExportDate:{type: String, required: true},
    ExportQuantity:{type: String, required: true}
})

const Export = mongoose.model("Export", exportSchema);
export default Export;