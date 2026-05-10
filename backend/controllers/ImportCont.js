import Import from '../models/Import.js';

export const addImport = async (req, res) => {
    try {
      const addNew = await Import.insertMany(req.body);
      res.status(201).json(addNew);   
    } catch (error) {
        res.status(500).json({errMsg: error.message});
    }
}

export const getAllImport = async (req, res) => {
    try {
     const foundData = await Import.find().populate('FurnitureId','FurnitureId').lean();
     res.status(200).json(foundData);   
    } catch (error) {
        res.status(500).json({errMsg: error.message});
    }
}

export const getImportById = async (req, res) => {
    try {
      const {id} = req.params;
      const foundId = await Import.findById(id);
      res.status(200).json(foundId);  
    } catch (error) {
        res.status(500).json({errMsg: error.message});
    }
}

export const deleteOne = async (req, res) => {
    try {
     const {id}= req.params;
     const deleted = await Import.findByIdAndDelete(id);
     res.status(200).json({msg: "something deleted:", deleted});   
    } catch (error) {
        res.status(500).json({errMsg: error.message});
    }
}

export const UpdateOne = async (req, res) => {
    try {
     const {id}= req.params;
     const updated = await Import.findByIdAndUpdate(id, req.body, {new:true});
     res.status(201).json(updated);   
    } catch (error) {
        res.status(500).json({errMsg: error.message});
    }
}