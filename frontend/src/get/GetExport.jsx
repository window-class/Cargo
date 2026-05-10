import React, { useEffect, useState } from "react";
import { Link } from "react-router";
import axios from '../api';

export default function GetExport(){
    const [imports, setImports] = useState([]);
    useEffect(()=>{
       axios.get("http://localhost:8391/api/getAllExport", imports)
       .then((res)=>{
        setImports(res.data);
        console.log("data are available");
       })
       .catch((error)=>{
        console.log("data unavailable, please check:", error);
       });
    },[]);

    const deleteHandle = async(id)=>{
        axios.delete(`http://localhost:8391/api/deleteExport/${id}`)
        .then((res)=>{
            setImports((prev)=>prev.filter((fir)=>fir._id !==id));
            console.log("delete data", res);
        })
    }
    return(
        <div className="min-h-screen flex justify-center items-center bg-gray-200">
         <div className="w-xl p-4 sm:w-lg md:w-xl lg:w-2xl xl:w-4xl bg-white rounded shadow-lg">
          <h1 className="text-xl font-bold">Exported Furnitures...</h1>
          <div className="bg-white rounded-lg shadow overflow-x-auto">
            {imports.length === 0 ? (
              <p className="p-6 text-center text-gray-600 dark:text-gray-400">Nothing imported</p>
            ) : (
              <table className="w-full">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-6 py-3 text-left text-gray-900 font-bold">Furniture Id</th>
                    <th className="px-6 py-3 text-left text-gray-900 font-bold">Import dates</th>
                    <th className="px-6 py-3 text-left text-gray-900 font-bold">Imports Quantity</th>
                    <th className="px-6 py-3 text-left text-gray-900 font-bold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {imports.map(imp => (
                    <tr key={imp._id} className="border-t border-gray-200 hover:bg-gray-50">
                      <td className="px-6 py-4 text-gray-900">{imp.FurnitureId.FurnitureId}</td>
                      <td className="px-6 py-4 text-gray-900">
                        {imp.ExportDate}
                      </td>
                      <td className="px-6 py-4 text-gray-900">{imp.ExportQuantity}</td>
                      <td className="px-6 py-4 space-x-2">
                        <button
                          className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-sm transition"
                        >
                        <Link to={`/UpdateExport/${imp._id}`} >Edit</Link>
                        </button>
                        <button onClick={()=>{if(window.confirm('ready to remove?')) deleteHandle(imp._id)}}
                          className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-sm transition"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
          <button
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 mt-2 rounded text-sm transition"
          ><Link to="/AddExport">add new +</Link></button>
                    <button
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 mt-2 rounded float-right text-sm transition"
          ><Link to="/">Home</Link></button>
         </div>
        </div>
    )
}
