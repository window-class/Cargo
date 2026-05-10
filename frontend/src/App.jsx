import React from "react";
import { BrowserRouter, Routes, Route } from "react-router";
import Home from "./Home";
import Login from "./Login";
import ProtectedRoute from "./ProtectedRoute";
import UserInfo from "./UserInfo";
import AddFurniture from "./add/AddFurniture";
import GetFurniture from "./get/GetFurniture";
import UpdateFurniture from "./update/UpdateFurniture";
import AddImport from "./add/AddImport";
import GetImport from "./get/GetImport";
import UpdateImport from "./update/UpdateImport";
import AddExport from "./add/AddExport";
import GetExport from "./get/GetExport";
import UpdateExport from "./update/UpdateExport";
import { Report } from "./Report";

export default function App(){
  return(
  <BrowserRouter>
  <Routes>
    <Route path="/login" element={<Login/>}/>
    <Route element={<ProtectedRoute/>}>
      <Route path="/" element={<Home/>}/>
      <Route path="/user-info" element={<UserInfo/>}/>
      <Route path="/AddFurniture" element={<AddFurniture/>}/>
      <Route path="/GetFurniture" element={<GetFurniture/>}/>
      <Route path="/UpdateFurniture/:id" element={<UpdateFurniture/>}/>
      <Route path="/AddImport" element={<AddImport/>}/>
      <Route path="/GetImport" element={<GetImport/>}/>
      <Route path="/UpdateImport/:id" element={<UpdateImport/>}/>
      <Route path="/AddExport" element={<AddExport/>}/>
      <Route path="/GetExport" element={<GetExport/>}/>
      <Route path="/UpdateExport/:id" element={<UpdateExport/>}/>
      <Route path="/report" element={<Report/>} />
    </Route>
  </Routes>
  </BrowserRouter>

)
}
