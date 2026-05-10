import React, { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router";
import axios from '../api'

export default function UpdateImport(){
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
    const [imports, setImports]=useState({
        //Import (FurnitureId (FK), ImportDate, ImportQuantity)
        FurnitureId:'',
        ImportDate:'',
        ImportQuantity:''        
    });
    const [msg, setMsg]=useState('');
    const [msgTyp, setMsgTyp]=useState('');
    const navigate = useNavigate();
   
    const inputHandle = async (e) => {
        const {name, value}=e.target;
        setImports({...imports,[name]: value});
    }
const {id}=useParams();
useEffect(()=>{
    axios.get(`http://localhost:8391/api/getImportById/${id}`)
    .then((res)=>{
        setImports(res.data);
        console.log("Id found has data:", res);
    })
},[id]);    
    const submitForm = async (e) => {
        e.preventDefault();
    try {
      const res = await axios.put(`http://localhost:8391/api/updateImport/${id}`, imports);
      console.log("data edited are:", res);
      setMsg("imports data altered, directing...");
      setMsgTyp('well');
      setTimeout(()=>{navigate('/GetImport');}, 3000);  
    } catch (error) {
        console.log("failed to import", error);
        setMsg("failed to alter import, refreshing...");
        setMsgTyp('not');
        setTimeout(()=>{window.location.reload();}, 5000);
    }    
    }
    return(
        <div className="min-h-screen bg-gray-200 flex flex-col justify-center items-center">
            <div className="w-xl sm:w-lg md:w-xl xl:w-2xl bg-white p-4 rounded shadow-lg">
              <form onSubmit={submitForm}>
                <h1 className="font-bold text-xl">Update Imports furniture</h1>
                {msg &&(<div className={`font-medium text-md rounded ${msgTyp=='well'?'text-green-500 p-2 border-1 border-green-500 bg-green-200':'text-red-500 p-2 border-1 border-red-500 bg-red-200'}`}>{msg}</div>)}
               <div>
                <label className="block font-medium mb-2">Furniture Id</label>
                <select name="FurnitureId" onChange={inputHandle} required
                       autoComplete="off" value={imports.FurnitureId}
                       className="w-full p-2 outline-1 outline-green-400 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded">
                <option value="">select furniture id...</option>
                {furnitures.map((furn)=>(
                <option value={furn._id} key={furn._id}>{furn.FurnitureId}</option>    
                ))}
                </select>        
                </div>
                <div>
                <label className="block font-medium mb-2">Import Date</label>
                <input type="date" name="ImportDate" onChange={inputHandle}
                    required autoComplete="off"
                       value={imports.ImportDate}
                       className="w-full p-2 outline-1 outline-green-400 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded"/>
                </div>
                <div>
                <label className="block font-medium mb-2">Import Quantity</label>
                <input type="number" name="ImportQuantity" onChange={inputHandle}
                       placeholder="quantity in numbers.." required
                       autoComplete="off"
                       value={imports.ImportQuantity}
                       className="w-full p-2 outline-1 outline-green-400 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded"/>
                </div>
                <button className="mt-2 font-medium text-white bg-blue-500 py-2 px-4 rounded">update</button> &nbsp;&nbsp;
                <button className="mt-2 font-medium text-white bg-green-500 py-2 px-4 hover:underline rounded"><Link to="/GetImport">get list</Link></button> 
              </form>
            </div>
        </div>
    )
}
