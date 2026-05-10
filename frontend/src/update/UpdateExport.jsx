import React, { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router";
import axios from '../api'

export default function UpdateExport(){
    const [furnitures, setFurnitures] = useState([]);
    useEffect(()=>{
       axios.get("http://localhost:8391/api/getAllFurniture", furnitures)
       .then((res)=>{
        setFurnitures(res.data);
        console.log("data are available");
       })
       .catch((error)=>{
        console.log("data unavailable, please check:", error);
       });
    },[]);
    const [exports, setExports]=useState({
        //Export (FurnitureId (FK), ExportDate, ExportQuantity)
        FurnitureId:'',
        ExportDate:'',
        ExportQuantity:''        
    });
    const [msg, setMsg]=useState('');
    const [msgTyp, setMsgTyp]=useState('');
    const navigate = useNavigate();
   
    const inputHandle = async (e) => {
        const {name, value}=e.target;
        setExports({...exports,[name]: value});
    }
  const {id}=useParams();
  useEffect(()=>{
    axios.get(`http://localhost:8391/api/getExportById/${id}`)
    .then((res)=>{
        setExports(res.data);
        console.log("Found export Id:", res);
    })
  },[id]);  
    const submitForm = async (e) => {
        e.preventDefault();
    try {
      const res = await axios.put(`http://localhost:8391/api/updateExport/${id}`, exports);
      console.log("data edited with news for:", res);
      setMsg("export updated well, directing...");
      setMsgTyp('well');
      setTimeout(()=>{navigate('/GetExport');}, 3000);  
    } catch (error) {
        console.log("failed to edit exports", error);
        setMsg("failed to edit export, refreshing...");
        setMsgTyp('not');
        setTimeout(()=>{window.location.reload();}, 5000);
    }    
    }
    return(
        <div className="min-h-screen bg-gray-200 flex flex-col justify-center items-center">
            <div className="w-xl sm:w-lg md:w-xl xl:w-2xl bg-white p-4 rounded shadow-lg">
              <form onSubmit={submitForm}>
                <h1 className="font-bold text-xl">Update exported furniture</h1>
                {msg &&(<div className={`font-medium text-md rounded ${msgTyp=='well'?'text-green-500 p-2 border-1 border-green-500 bg-green-200':'text-red-500 p-2 border-1 border-red-500 bg-red-200'}`}>{msg}</div>)}
               <div>
                <label className="block font-medium mb-2">Furniture Id</label>
                <select name="FurnitureId" onChange={inputHandle} required
                       autoComplete="off" value={exports.FurnitureId}
                       className="w-full p-2 outline-1 outline-green-400 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded">
                <option value="">select furniture id...</option>
                {furnitures.map((furn)=>(
                <option value={furn._id} key={furn._id}>{furn.FurnitureId}</option>    
                ))}
                </select>        
                </div>
                <div>
                <label className="block font-medium mb-2">Import Date</label>
                <input type="date" name="ExportDate" onChange={inputHandle}
                    required autoComplete="off"
                       value={exports.ExportDate}
                       className="w-full p-2 outline-1 outline-green-400 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded"/>
                </div>
                <div>
                <label className="block font-medium mb-2">Import Quantity</label>
                <input type="number" name="ExportQuantity" onChange={inputHandle}
                       placeholder="quantity in numbers.." required
                       autoComplete="off"
                       value={exports.ExportQuantity}
                       className="w-full p-2 outline-1 outline-green-400 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded"/>
                </div>
                <button className="mt-2 font-medium text-white bg-blue-500 py-2 px-4 rounded">update exports</button> &nbsp;&nbsp;
                <button className="mt-2 font-medium text-white bg-green-500 py-2 px-4 hover:underline rounded"><Link to="/GetExport">get list</Link></button> 
              </form>
            </div>
        </div>
    )
}
