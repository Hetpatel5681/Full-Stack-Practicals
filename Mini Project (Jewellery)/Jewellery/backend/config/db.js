import mongoose from 'mongoose';

export const connectDB = async () => {
    await mongoose.connect('mongodb+srv://snehpatel:sneh1preet@cluster0.8h96dxb.mongodb.net/Aashirwaad').then(()=>console.log("DB Connected"));
}