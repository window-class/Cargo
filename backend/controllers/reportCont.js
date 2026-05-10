import Furniture from '../models/Furniture.js';
import Import from '../models/Import.js';
import Export from '../models/Export.js';

export const getReport = async (req, res) => {
    try {
        const { startDate, endDate, month } = req.query;
        const furnitures = await Furniture.find().sort({ FurnitureId: 1 });
        const imports = await Import.find();
        const exportsData = await Export.find();

        const numberValue = (value) => Number(value) || 0;
        const joinDates = (records, field) => records.map((record) => record[field]).join(", ") || "-";
        const filterStart = month ? `${month}-01` : startDate;
        const filterEnd = month ? `${month}-31` : endDate;
        const hasDateFilter = Boolean(filterStart || filterEnd);
        const isInDateRange = (date) => {
            if (!date) return false;
            if (filterStart && date < filterStart) return false;
            if (filterEnd && date > filterEnd) return false;
            return true;
        };

        const report = furnitures.map((furniture) => {
            const furnitureImports = imports.filter(
                (item) =>
                    item.FurnitureId.toString() === furniture._id.toString() &&
                    isInDateRange(item.ImportDate)
            );
            const furnitureExports = exportsData.filter(
                (item) =>
                    item.FurnitureId.toString() === furniture._id.toString() &&
                    isInDateRange(item.ExportDate)
            );
            const quantityIn = furnitureImports.reduce(
                (total, item) => total + numberValue(item.ImportQuantity),
                0
            );
            const quantityOut = furnitureExports.reduce(
                (total, item) => total + numberValue(item.ExportQuantity),
                0
            );
            const currentStock = quantityIn - quantityOut;

            return {
                _id: furniture._id,
                FurnitureId: furniture.FurnitureId,
                FurnitureName: furniture.FurnitureName,
                FurnitureOwnerName: furniture.FurnitureOwnerName,
                ImportDates: joinDates(furnitureImports, "ImportDate"),
                ExportDates: joinDates(furnitureExports, "ExportDate"),
                ImportQuantity: quantityIn,
                ExportQuantity: quantityOut,
                CurrentStock: currentStock,
                Decision: currentStock >= 0 ? "Available" : "Shortage"
            };
        }).filter((item) => !hasDateFilter || item.ImportQuantity > 0 || item.ExportQuantity > 0);

        const summary = report.reduce(
            (total, item) => ({
                totalImport: total.totalImport + item.ImportQuantity,
                totalExport: total.totalExport + item.ExportQuantity,
                totalStock: total.totalStock + item.CurrentStock,
            }),
            { totalImport: 0, totalExport: 0, totalStock: 0 }
        );

        res.json({ report, summary });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
