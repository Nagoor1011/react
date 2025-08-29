import { FieldErrors, UseFormRegister, UseFormStateReturn } from "react-hook-form"
import { RegisterV2Req } from "../../../types/authTypes"

interface AccDetailsProps {
    register: UseFormRegister<RegisterV2Req>;
    formState: UseFormStateReturn<RegisterV2Req>;
   
}
const accTypes = [
  { value: 'savings', label: 'Savings Acc' },
  { value: 'current', label: 'Current Acc' },
  { value: 'deposit', label: 'Deposit Acc' },
];
const AccDetailsForm : React.FC<AccDetailsProps> = ({register,formState}) =>{
     const { touchedFields, isSubmitted,errors } = formState;
    return(
        <div className="space-y-6">
            {/**Acc type */}
            <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700">
                    Account Type
                </label>
                <select
                    {...register('accType')}
                    className="mt-1 block w-full border border-gray-300 rounded shadow-sm p-2"
                >
                    <option value="">Select Acc Type</option>
                    {accTypes.map((acc)=>(
                        <option key={acc.value} value={acc.value}>{acc.label}</option>
                    ))}
                </select>
                {errors.accType && typeof errors.accType.message === 'string' && (
                    <p className="text-red-700 text-sm mt-1">{errors.accType.message}</p>
                )}
            </div>
            {/** Debit card */}
            <div className="mt-4">
                <input type="checkbox" {...register('isdebitCardRequired')}
                    id="debitCard"
                    className="h-4 w-4 text-blue-600 border-gray-300 rounded"/>
                <label  htmlFor="debitCard" className="text-sm block text-gray-700">
                    Request Debit Card
                </label>
                {errors.isdebitCardRequired && typeof errors.isdebitCardRequired.message === 'string' && (
                    <p className="text-red-700 text-sm mt-1">{errors.isdebitCardRequired.message}</p>
                )}
            </div>
            over
        </div>
    )
}

export default AccDetailsForm;