import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  phone: { type: String },
  image: { type: String, default: "" }, // ✅ added this line
  address: {
    street: { type: String },
    city: { type: String },
    state: { type: String },
    pincode: { type: String },
    country: { type: String }
  },
  cartData: { type: Object, default: {} },
  role: { type: String, enum: ['user', 'admin'], default: 'user' }
}, { minimize: false, timestamps: true });


const userModel = mongoose.models.user || mongoose.model('user', userSchema);
export default userModel;