import jewelleryModel from "../models/jewelleryModel.js";
import fs from "fs";
import { error } from "console";

//add jewellery item

const addJewellery = async (req, res) => {

    let image_filename = `${req.file.filename}`;

    const jewellery = new jewelleryModel({
        name: req.body.name,
        image: image_filename,
        description: req.body.description,
        price: req.body.price,
        category: req.body.category
    })
    try {
        await jewellery.save();
        res.json({ success: true, message: "Jewellery Added" })
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error" })
    }
}

//all jewellery list
const listJewellery = async (req, res) => {
    try {
        const jewellerys = await jewelleryModel.find({});
        res.json({ success: true, data: jewellerys })
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error" })
    }
}

//remove jewellery item
const removeJewellery = async (req, res) => {
    try {
        const jewellery = await jewelleryModel.findById(req.body.id);
        fs.unlink(`uploads/${jewellery.image}`, () => { })

        await jewelleryModel.findByIdAndDelete(req.body.id);
        res.json({ success: true, message: "Jewellery Removed" })
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error" })
    }
}

export { addJewellery, listJewellery, removeJewellery }