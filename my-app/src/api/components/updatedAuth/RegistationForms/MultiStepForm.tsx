import { useEffect, useMemo, useState } from "react";
import { FormProvider, Resolver, useForm } from "react-hook-form";
import { RegisterV2Req, RegisterV2Res } from "../../../types/authTypes";
import { registerV1Schema } from "../../../validation/authSchema";
import { yupResolver } from "@hookform/resolvers/yup";
import { useSubmitRegistrationMutation } from "../../../featuresApi/authApi";
import PersonalDetailsForm from "./PersonalDetailsForm";
import AccDetailsForm from "./AccDetailsForm";
import OverViewForm from "./OverviewForm";
import FormStepper from "./FormStepper";
import DialogComp from "../../GeneralErr";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { hideModal, showModal } from "../../../slice/modalSlice";

const stepFieldMap: Record<number, Array<keyof RegisterV2Req>> = {
    0: ['fName', 'lName', 'email', 'dob', 'sex', 'nationality', 'nationalityId', 'address', 'addrDoc', 'password', 'cPassword', 'userId'],
    1: ['accType', 'isCreditCardRequired', 'isdebitCardRequired'],
    2: ['isTnCAgreed']
}

export default function MultistepRegistrationForm() {
    const [step, setStep] = useState(0);
    const navigate = useNavigate();
    const dispatch = useDispatch();


    const methods = useForm<RegisterV2Req>({
        mode: 'onTouched',
        resolver: yupResolver(registerV1Schema),
        defaultValues: {
            fName: '',
            lName: '',
            email: '',
            dob: '',
            sex: '',
            nationality: '',
            nationalityId: [],
            address: '',
            addrDoc: [],
            userId: '',
            password: '',
            cPassword: '',
            accType: '',
            isCreditCardRequired: false,
            isdebitCardRequired: false,
            isTnCAgreed: true,
        }
    });
    const { handleSubmit, trigger, formState } = methods;
    const [submitRegistration, { isLoading, isSuccess, isError }] = useSubmitRegistrationMutation();

    const handleNext = async () => {
        const valid = await trigger(stepFieldMap[step]);
        if (valid) {
            setStep(step + 1);
        }
    };


    const handleBack = () => setStep((prev) => prev - 1);

    const handleEdit = () => setStep(0)

    const errDialongPrimaryHanlder = () => {
        dispatch(hideModal());
    }

    const dispatchErrHandler = () => {
        dispatch(showModal({
            isOpenModal: true,
            desc: 'Issue in login now. please try later',
            title: 'Network issue',
            primaryBtn: 'Ok',
        }))
    }
    const renderStep = useMemo(() => {
        switch (step) {
            case 0:
                return (
                    <PersonalDetailsForm
                        register={methods.register}
                        formState={formState}
                    />
                );
            case 1:
                return <AccDetailsForm register={methods.register} formState={formState} />;
            case 2:
                return <OverViewForm register={methods.register} formState={formState} />;
            default:
                return null;
        }
    }, [step, methods.register, formState]);


    const OnRegFormSubmit = async (data: RegisterV2Req) => {
        console.log(data, "data00")
        const formData = new FormData();
        // Append text fields
        formData.append("fName", data.fName);
        formData.append("lName", data.lName);
        formData.append("email", data.email);
        formData.append("dob", data.dob);
        formData.append("sex", data.sex);
        formData.append("nationality", data.nationality);
        formData.append("address", data.address);
        formData.append("userId", data.userId);
        formData.append("password", data.password);
        formData.append("cPassword", data.cPassword);
        formData.append("accType", data.accType);
        formData.append("isCreditCardRequired", String(data.isCreditCardRequired));
        formData.append("isdebitCardRequired", String(data.isdebitCardRequired));
        formData.append("isTnCAgreed", String(data.isTnCAgreed));

        // Append file if present
        if (data.addrDoc && data.addrDoc.length > 0) {
            formData.append("addrDoc", data.addrDoc[0]);
        }

        if (data.nationalityId && data.nationalityId.length > 0) {
            formData.append("nationalityId", data.nationalityId[0]);
        }

        try {
            console.log(formData instanceof FormData); // should be true

            const resp: RegisterV2Res = await submitRegistration(formData).unwrap();
            if (resp?.accountNumber)
                navigate('/loginV1');
            else {
                dispatchErrHandler();

            }

        } catch (err) {
            dispatchErrHandler();
        }

    }
    return (
        <>
            <FormProvider {...methods}>
                <form
                    onSubmit={handleSubmit(OnRegFormSubmit)}
                    className="max-w-3xl mx-auto p-6 bg-white shadow-md rounded-sm"
                >{step}
                    <FormStepper currentStep={step} />
                    <div className="mb-6">
                        {renderStep}
                    </div>
                    <div className="flex justify-between mt-4">
                        {step > 0 &&
                            (<button type="button" onClick={handleBack}
                                className="px-4 py-2 bg-gray-100 text-black rounded">
                                Back
                            </button>
                            )}
                        {step < 2 &&
                            (<button type="button" onClick={handleNext}
                                className="px-4 py-2 bg-blue-700 text-white rounded">
                                Continue
                            </button>
                            )}
                        {step === 2 &&
                            (<div className="ml-auto flex items-center space-x-2">
                                <button className="px-4 py-2 bg-yellow-200 text-red rounded"
                                    type="button" onClick={handleEdit}>Edit</button>
                                <button className="px-4 py-2 bg-green-600 text-white rounded">
                                    {isLoading ? 'Submitting...' : 'Submit'}
                                </button>
                            </div>)
                        }

                    </div>
                </form>
            </FormProvider>
        </>
    )
}