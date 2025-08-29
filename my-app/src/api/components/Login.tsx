import { useForm } from "react-hook-form";
import { useLoginMutation, useLoginV1Mutation } from "../featuresApi/authApi"
import { useDispatch, useSelector } from "react-redux";
import { LoginReq, LoginRes } from "../types/authTypes";
import { yupResolver } from "@hookform/resolvers/yup";
import { loginSchema } from "../validation/authSchema";
import { setToken } from "../slice/authSlice";
import { RootState } from "../store";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import { showModal } from "../slice/modalSlice";

export const Login : React.FC = ()=>{
    const [loginV1,{isLoading,error}] = useLoginV1Mutation();
    const token = useSelector((state:RootState)=>state.auth.token);
    const {register,handleSubmit,formState:{errors}} = useForm<LoginReq>({
        resolver:yupResolver(loginSchema)
    });
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const appContext = useContext(AppContext)!;
    const userInfo = useSelector((state:RootState) => state.auth.user);

    const Onsubmit = async (data:LoginReq)=>{
        try{
           const response:LoginRes = await loginV1(data).unwrap();
            appContext.handleLogin(response);
           dispatch(setToken(response));
            navigate('/dashboard');
        }catch(err){
           dispatch(showModal({
            
           }))
        }
    }
    
    return(<>
                <div>Login Form</div>
        <form onSubmit={handleSubmit(Onsubmit)}>
            <input type="text" {...register('email')} placeholder="Email" />
            <p>{errors?.email?.message}</p>

            <input type="text" {...register('password')} placeholder="Password" />
            <p>{errors?.password?.message}</p>

            <button type="submit" disabled={isLoading}>
                {isLoading ? 'Logging in' : 'Log in'}
            </button>
        </form>

        </>

    )
}

export default Login;