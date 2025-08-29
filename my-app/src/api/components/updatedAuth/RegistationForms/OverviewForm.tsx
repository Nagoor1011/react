import { UseFormRegister, UseFormStateReturn } from "react-hook-form"
import { RegisterV2Req, RegisterV2Res } from "../../../types/authTypes"

interface overViewProps {
    register: UseFormRegister<RegisterV2Req>,
    formState: UseFormStateReturn<RegisterV2Req>
}
const OverViewForm : React.FC<overViewProps> = ({register,formState}) =>{
    const {errors, touchedFields} = formState
    return(<>
        {/** Check box */}
        <div>
            <label htmlFor="tnc"> 
            <input type="checkbox" {...register('isTnCAgreed')} id="tnc"/>
            I, agree with the Terms and Conditions</label>
            {typeof errors.isTnCAgreed?.message === 'string' && (
                    <p className="text-red-700 text-sm mt-1">{errors.isTnCAgreed.message}</p>
                )}
        </div>
    </>)
}

export default OverViewForm