import { useFormContext, UseFormRegister, UseFormStateReturn, UseFormTrigger } from "react-hook-form";
import { RegisterV2Req } from "../../../types/authTypes";

interface personalDetailsProps {
    register: UseFormRegister<RegisterV2Req>;
    formState: UseFormStateReturn<RegisterV2Req>;
    // trigger: UseFormTrigger<RegisterV2Req>;
    // setActiveField: React.Dispatch<React.SetStateAction<keyof RegisterV2Req | null>>;  // <== new

}

const nationalities = [
    { value: "India", label: "India" },
    { value: "UAE", label: "UAE" },
    { value: "Iran", label: "Iran" },
    { value: "Jordan", label: "Jordan" },

]

const PersonalDetailsForm: React.FC<personalDetailsProps> = ({ register, formState/*, trigger, setActiveField*/ }) => {
    const { touchedFields, isSubmitted, errors } = formState;
    return (
        <div>
            {/** First name  */}
            <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700">
                    First Name
                </label>
                <input
                    type="text"
                    {...register('fName')}
                    className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                />
                {typeof errors.fName?.message === 'string' && (
                    <p className="text-red-700 text-sm mt-1">{errors.fName.message}</p>
                )}

            </div>
            {/**last Name */}
            <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700">
                    Last Name
                </label>
                <input
                    type="text"
                    {...register('lName')}
                    className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                />
                {typeof errors.lName?.message === 'string' && (
                    <p className="text-red-700 text-sm mt-1">{errors.lName.message}</p>
                )}
            </div>
            {/**Email */}
            <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700">
                    Email
                </label>
                <input
                    type="email"
                    {...register('email')}
                    className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                />
                {typeof errors.email?.message === 'string' && (
                    <p className="text-red-700 text-sm mt-1">{errors.email.message}</p>
                )}
            </div>
            {/**DOB */}
            <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700">
                    DOB
                </label>
                <input
                    type="date"
                    {...register('dob')}
                    className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                />
                {typeof errors.dob?.message === 'string' && (
                    <p className="text-red-700 text-sm mt-1">{errors.dob.message}</p>
                )}
            </div>
            {/** Sex */}
            <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Sex</label>
                <div className="flex gap-4">
                    {['Male', 'Female'].map((item) => (
                        <label key={item} className="flex items-center space-x-2">
                            <input type="radio" value={item} {...register('sex')}
                                className="text-blue-600" />
                            <span>{item}</span>
                        </label>
                    ))}
                </div>
                {typeof errors.sex?.message === 'string' && (
                    <p className="text-red-700 text-sm mt-1">{errors.sex.message}</p>
                )}
            </div>
            {/**Nationality editable drop down */}
            <div >
                <label className="block text-sm font-medium text-gray-700 mb-1">Nationality</label>
                <input list="nationality-options"
                    id="nationality"
                    placeholder="Select an option"
                    {...register('nationality')} />
                <datalist id="nationality-options"
                >
                    {nationalities && (
                        nationalities.map((opt) => (
                            <option key={opt.value} value={opt.label}></option>
                        ))
                    )}
                </datalist>
                {typeof errors.nationality?.message === 'string' && (
                    <p className="text-red-700 text-sm mt-1">{errors.nationality.message}</p>
                )}
            </div>
            {/** Nationality Doc */}
            <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Nationality Id</label>
                <input
                    type="file" {...register('nationalityId')} />
                {typeof errors.nationalityId?.message === 'string' && (
                    <p className="text-red-700 text-sm mt-1">{errors.nationalityId.message}</p>
                )}
            </div>
            {/**addr */}
            <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700">
                    Address
                </label>
                <input
                    type="text"
                    {...register('address')}
                    className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                />
                {typeof errors.address?.message === 'string' && (
                    <p className="text-red-700 text-sm mt-1">{errors.address.message}</p>
                )}
            </div>
            {/** Addr Doc */}
            <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Nationality Id</label>
                <input
                    type="file" {...register('addrDoc')} />
                {typeof errors.addrDoc?.message === 'string' && (
                    <p className="text-red-700 text-sm mt-1">{errors.addrDoc.message}</p>
                )}
            </div>
            {/**user Id */}
            <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700">
                    User Id
                </label>
                <input
                    type="text"
                    {...register('userId')}
                    className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                />
                {typeof errors.userId?.message === 'string' && (
                    <p className="text-red-700 text-sm mt-1">{errors.userId.message}</p>
                )}
            </div>
            {/**password */}
            <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700">
                    Password
                </label>
                <input
                    type="password"
                    {...register('password')}
                    className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                />
                {typeof errors.password?.message === 'string' && (
                    <p className="text-red-700 text-sm mt-1">{errors.password.message}</p>
                )}
            </div>
            {/**Confirm password */}
            <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700">
                    Confirm Password
                </label>
                <input
                    type="password"
                    {...register('cPassword')}
                    className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                />
                {typeof errors.cPassword?.message === 'string' && (
                    <p className="text-red-700 text-sm mt-1">{errors.cPassword.message}</p>
                )}
            </div>
        </div>
    )
}

export default PersonalDetailsForm;