import express from 'express'
import { addJewellery,listJewellery,removeJewellery } from '../controllers/jewelleryController.js'
import multer from 'multer'

const jewelleryRouter = express.Router();

//Image Storage Engine

const storage = multer.diskStorage({
    destination: "uploads",
    filename: (req, file, cb)=>{
        return cb(null, `${Date.now()}${file.originalname}`)
    }
})

const upload = multer({storage: storage,})

jewelleryRouter.post("/add",upload.single("image"),addJewellery)
jewelleryRouter.get("/list",listJewellery)
jewelleryRouter.post("/remove",removeJewellery);



export default jewelleryRouter;