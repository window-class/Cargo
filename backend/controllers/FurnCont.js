import Furniture from "../models/Furniture.js";

export const addFurn = async (req, res) => {
    try {
       const newFurn = new Furniture(req.body);
       const {FurnitureId}=newFurn;
       const furnExist = await Furniture.findOne({FurnitureId});
       if(furnExist){
        return res.status(400).json({msg: "Furniture already exist"});
       } 
       const saveOne = await newFurn.save();
       res.status(201).json(saveOne);
    } catch (error) {
        res.status(500).json({errorMessage: error.message})
    }
}

export const getAllFurns = async (req, res) => {
    try {
      const foundData = await Furniture.find();
      if(!foundData){
        return res.status(404).json({msg:"No data found on furnitures"})
      }  
      res.status(200).json(foundData);
    } catch (error) {
        res.status(500).json({errorMessage: error.message})
    }
}

export const getFurnById= async (req, res) => {
    try {
      const {id} = req.params;
      const foundId=await Furniture.findById(id);
      if(!foundId){
        return res.status(404).json({msg:"Id not found"});
      }  
      res.status(200).json(foundId);
    } catch (error) {
        res.status(500).json({errorMessage: error.message})
    }
}

export const deleteOne = async (req, res) => {
    try {
      const {id} = req.params;
      const deleted = await Furniture.findByIdAndDelete(id);
      res.status(200).json({msg:"data deleted well:", deleted});  
    } catch (error) {
        res.status(500).json({errorMessage: error.message})
    }
}

export const updateOne = async (req, res) => {
    try {
        const {id} = req.params;
        const updated = await Furniture.findByIdAndUpdate(id, req.body,{new: true});
        res.status(201).json(updated);  
    } catch (error) {
        res.status(500).json({errorMessage: error.message})
    }
}