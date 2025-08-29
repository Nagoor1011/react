import { useNavigate } from "react-router-dom";
import { useRegisterMutation } from "../featuresApi/authApi";
import { useForm } from "react-hook-form";
import { registrationSchema } from "../validation/authSchema";
import {yupResolver} from '@hookform/resolvers/yup';
import { RegisterReq } from "../types/authTypes";

export const RegisterForm = ()=>{
    const navigate = useNavigate();
    const [register,{isLoading,error}] = useRegisterMutation();
    const {register:rf,handleSubmit,formState:{errors}} = useForm<RegisterReq>({
        resolver:yupResolver(registrationSchema)
    });
    const OnSubmit =async(data:RegisterReq) =>{
        try{
            register(data).unwrap();
            navigate('/login')
        }catch(err){

        }
    }

    return(
        <form onSubmit={handleSubmit(OnSubmit)} className="">
            <input type="text" {...rf('name')} placeholder="Name" />
            <p>{errors?.name?.message}</p>

            <input type="text" {...rf('email')} placeholder="email" />
            <p>{errors?.email?.message}</p>

            <input type="password" {...rf('password')} placeholder="Password" />
            <p>{errors?.password?.message}</p>

            <input type="text" {...rf('userId')} placeholder="UserId" />
            <p>{errors?.userId?.message}</p>

            <button type="submit" disabled={isLoading}>
                {isLoading? 'Registering...' : 'Register'}
            </button>

            {error && <p>Failed:{(error as any)?.data?.message}</p>}
        </form>
    )
}

