import mongoose from "mongoose";

const jewellerySchema = new mongoose.Schema({
  name: {type: String,required: true},
  image: {type: String,required: true},
  description: {type: String,required: true},
  price: {type: Number,required: true},
  category: {type: String,required: true},
})

const jewelleryModel = mongoose.models.jewellery || mongoose.model("jewellery", jewellerySchema);

export default jewelleryModel;