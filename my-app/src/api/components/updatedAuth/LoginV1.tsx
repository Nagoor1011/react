import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../store";
import { useLoginV1Mutation } from "../../featuresApi/authApi";
import { useForm } from "react-hook-form";
import { LoginReq, LoginRes } from "../../types/authTypes";
import { yupResolver } from "@hookform/resolvers/yup";
import { loginSchema } from "../../validation/authSchema";
import { reset, setToken } from "../../slice/authSlice";
import DialogComp from "../GeneralErr";
import { hideModal, showModal } from "../../slice/modalSlice";
import { useNavigate } from "react-router-dom";
// import { signInWithEmailAndPassword } from "firebase/auth";
// import {auth} from '../../firebase/firebaseConfig';

const LoginV1: React.FC = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [loginV1, { isLoading, isSuccess, isError }] = useLoginV1Mutation();
    const { register, handleSubmit, formState: { errors } } = useForm<LoginReq>({
        resolver: yupResolver(loginSchema)
    });

    const errDialongPrimaryHanlder = () => {
        dispatch(hideModal());
    }

    const onSubmit = async (data: LoginReq) => {
        try {
            const resp: LoginRes = await loginV1(data).unwrap();
            const { token } = resp;
            // setIsloading(true);
            /** 
             * 
             * const resp = await signInWithEmailAndPassword(auth,email,password);
             const token = await resp.user.getIdToken();
            */

            dispatch(setToken(token));
            console.log(isError, "isErro");
            if (!token && isError) {
                dispatch(showModal(
                    {
                        isOpenModal: true,
                        desc: 'Issue in login now. please try later',
                        title: 'Network issue',
                        primaryBtn: 'Ok',
                    }
                ))
            }
        } catch (err) {
            dispatch(showModal(
                {
                    isOpenModal: true,
                    desc: 'Issue in login now. please try later',
                    title: 'Network issue',
                    primaryBtn: 'Ok',
                }
            ))
        } finally {
            console.log("inside final")
            dispatch(showModal(
                {
                    isOpenModal: true,
                    desc: 'Issue in login now. please try later',
                    title: 'Network issue',
                    primaryBtn: 'Ok',
                }
            ))
        }
    }
    return (<>
        <div className="fixed inset-0 flex items-center  bg-gray-100 ">
            <div className="flex mx-auto bg-white shadow-md rounded-sm p-6 w-full max-w-md">
                <h2 className="font-bold text-2xl mb-6 text-center">Login</h2>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <label className="px-4 mt-5">Email</label>
                    <input type="text" {...register('email')}
                        className="w-full border border-gray-300 block rounded-md p-2 mx-4"></input>
                    {errors.email && typeof errors.email.message === 'string' && (
                        <p className="text-red-700 text-sm mt-1">{errors.email.message}</p>
                    )}

                    <label className="px-4 mt-5">Password</label>
                    <input type="password" {...register('password')}
                        className="w-full border border-gray-300 block rounded-md p-2 mx-4"></input>
                    {errors.password && typeof errors.password?.message === 'string' && (
                        <p className="text-red-700 text-sm mt-1">{errors.password.message}</p>
                    )}

                    <button className="px-4 py-2 mt-5 mX-5 flex items-center justify-between bg-blue-600 text-white rounded">
                        {isLoading ? 'Logging In...' : 'Login'}
                    </button>

                </form>
            </div>
        </div>
    </>)
}

export default LoginV1;