import Export from '../models/Export.js';

export const addExport = async (req, res) => {
    try {
      const addNew = await Export.insertMany(req.body);
      res.status(201).json(addNew);   
    } catch (error) {
        res.status(500).json({errMsg: error.message});
    }
}

export const getAllExport = async (req, res) => {
    try {
     const foundData = await Export.find().populate('FurnitureId','FurnitureId').lean();
     res.status(200).json(foundData);   
    } catch (error) {
        res.status(500).json({errMsg: error.message});
    }
}

export const getExportById = async (req, res) => {
    try {
      const {id} = req.params;
      const foundId = await Export.findById(id);
      res.status(200).json(foundId);  
    } catch (error) {
        res.status(500).json({errMsg: error.message});
    }
}

export const deleteOne = async (req, res) => {
    try {
     const {id}= req.params;
     const deleted = await Export.findByIdAndDelete(id);
     res.status(200).json({msg: "something deleted:", deleted});   
    } catch (error) {
        res.status(500).json({errMsg: error.message});
    }
}

export const UpdateOne = async (req, res) => {
    try {
     const {id}= req.params;
     const updated = await Export.findByIdAndUpdate(id, req.body, {new:true});
     res.status(201).json(updated);   
    } catch (error) {
        res.status(500).json({errMsg: error.message});
    }
}