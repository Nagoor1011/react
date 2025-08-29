import { Navigate, Route, Routes } from "react-router-dom"
import { RegisterForm } from "../components/Register"
import { Login } from "../components/Login";
import MultistepRegistrationForm from "../components/updatedAuth/RegistationForms/MultiStepForm";
import LoginV1 from "../components/updatedAuth/LoginV1";
import ProtectedRoute from "./ProtectedRoute";
import MainLayout from "../components/MainLayout";
import Dashboard from "../components/Dashboard";
import DialogComp from "../components/GeneralErr";

export  const AppRoute = ()=>{
    return(<>
        <Routes>
        <Route path='/register' element={<RegisterForm />} />
        <Route path="/login" element={<Login />}></Route>
        <Route path="/registeration" element={<MultistepRegistrationForm />}></Route>
        <Route path="/loginV1" element={<LoginV1 />}></Route>
        <Route element={<ProtectedRoute />}>
            <Route element={<MainLayout />}>
                <Route path="/dashboard" element={<Dashboard />} />
            </Route>
        </Route>
    </Routes>
    <DialogComp /></>
    )
}

export default AppRoute;
