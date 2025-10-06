import mongoose from 'mongoose';

const adminUserSchema = new mongoose.Schema({
  email: { type: String, required: true },
  password: { type: String, required: true },
}, { timestamps: true });

const adminuserModel = mongoose.models.User || mongoose.model("AdminUser", adminUserSchema);

export default adminuserModel;
