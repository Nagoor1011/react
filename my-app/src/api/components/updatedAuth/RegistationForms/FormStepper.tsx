import {UserIcon, WalletIcon,CheckIcon } from '@heroicons/react/24/outline';

interface props {
    currentStep : number;
}

const steps = [
    {label:'Personal Info',icon: <UserIcon className='h-5 w-5'/>,stepKey:0},
    {label: 'Account Details', icon: <WalletIcon className='h-5 w-5'/>,stepKey:1},
    {label: 'Overview', icon:<CheckIcon className='h-5 w-5'/>,stepKey:2}
];

export default function FormStepper({currentStep}:props){
    return (
        <div className='flex justify-between mb-6 w-full'>
            {steps.map((step)=>{
                const isActive = step.stepKey === currentStep;
        const isCompleted = step.stepKey < currentStep;

        let bgColorClass = 'bg-gray-100 text-gray-400'; // default inactive
        if (isCompleted) bgColorClass = 'bg-green-600 text-white shadow-md'; // completed
        if (isActive) bgColorClass = 'bg-blue-600 text-white shadow-md'; // active
                return(
                    <div
                    key={step.stepKey}
                    className={`flex items-center gap-2 px-4 py-4 rounded-sm transition-all duration-300 
                        ${ bgColorClass} `
                       }
                >
                    {step.icon}
                    <span className={`${isActive} ? font-bold : font-normal`}> {step.label}</span>
                </div>
                )
                    
                
                
                    }
            )}
        </div>
    )
}