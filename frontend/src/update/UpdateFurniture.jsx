import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import axios from '../api'

export default function UpdateFurniture(){
    const [furniture, setFurniture]=useState({
        //Furniture (FurnitureId (PK), FurnitureName, FurnitureOwnerName)
        FurnitureId:'',
        FurnitureName:'',
        FurnitureOwnerName:''        
    });
    const [msg, setMsg]=useState('');
    const [msgTyp, setMsgTyp]=useState('');
    const navigate = useNavigate();
   
    const inputHandle = async (e) => {
        const {name, value}=e.target;
        setFurniture({...furniture,[name]: value});
    }

    const {id} = useParams();
    useEffect(()=>{
        axios.get(`http://localhost:8391/api/getFurniture/${id}`)
        .then((res)=>{
            setFurniture(res.data);
            console.log("found id is ready:", res);
        })
    },[id]);
    const submitForm = async (e) => {
        e.preventDefault();
    try {
      const res = await axios.put(`http://localhost:8391/api/updateFurniture/${id}`, furniture);
      console.log("data modified are:", res);
      setMsg("furniture updated well, directing...");
      setMsgTyp('well');
      setTimeout(()=>{navigate('/GetFurniture');}, 3000);  
    } catch (error) {
        console.log("failed to edit furniture", error);
        setMsg("failed to alt furniture, refreshing...");
        setMsgTyp('not');
        setTimeout(()=>{window.location.reload();}, 5000);
    }    
    }
    return(
        <div className="min-h-screen bg-gray-200 flex flex-col justify-center items-center">
            <div className="w-xl sm:w-lg md:w-xl xl:w-2xl bg-white p-4 rounded shadow-lg">
              <form onSubmit={submitForm}>
                <h1 className="font-bold text-xl">Update Furniture</h1>
                {msg &&(<div className={`font-medium text-md rounded ${msgTyp=='well'?'text-green-500 p-2 border-1 border-green-500 bg-green-200':'text-red-500 p-2 border-1 border-red-500 bg-red-200'}`}>{msg}</div>)}
               <div>
                <label className="block font-medium mb-2">Furniture Id</label>
                <input type="text" name="FurnitureId" onChange={inputHandle}
                       placeholder="Enter furn id.." required
                       autoComplete="off"
                       value={furniture.FurnitureId}
                       className="w-full p-2 outline-1 outline-green-400 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded"/>
                </div>
                <div>
                <label className="block font-medium mb-2">Furniture Name</label>
                <input type="text" name="FurnitureName" onChange={inputHandle}
                       placeholder="Enter furn name.." required
                       autoComplete="off"
                       value={furniture.FurnitureName}
                       className="w-full p-2 outline-1 outline-green-400 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded"/>
                </div>
                <div>
                <label className="block font-medium mb-2">Furniture owner name</label>
                <input type="text" name="FurnitureOwnerName" onChange={inputHandle}
                       placeholder="furn owner name.." required
                       autoComplete="off"
                       value={furniture.FurnitureOwnerName}
                       className="w-full p-2 outline-1 outline-green-400 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded"/>
                </div>
                <button className="mt-2 font-medium text-white bg-blue-500 py-2 px-4 rounded">Update</button> &nbsp;&nbsp;
                <button className="mt-2 font-medium text-white bg-green-500 py-2 px-4 hover:underline rounded"><Link to="/GetFurniture">get list</Link></button> 
              </form>
            </div>
        </div>
    )
}
