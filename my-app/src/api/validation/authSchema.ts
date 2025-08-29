import * as yup from 'yup'
import { RegisterV2Req } from '../types/authTypes';

const FILE_SIZE = 5*1024*1024;
const suportedFormat = ['image/jpg,image/jpeg,image/png,application/pdf'];
export const registrationSchema = yup.object({
    name:yup.string().required('Name is required').min(6),
    email:yup.string().email('Enter a valid email').required('Email is required'),
    password:yup.string().required('Please provide password').min(8),
    userId:yup.string().required('Enter UserId').min(8)
});

export const loginSchema = yup.object({
    email:yup.string().email().required('Enter email'),
    password:yup.string().required('Enter Password')
})

export const registerV1Schema = yup.object({
    fName:yup.string().required('First Name is required'),
    lName:yup.string().required('Last Name is required'),
    email:yup.string().email().required('Email is required'),
    dob:yup.string()
        .test('age','Your age must be 18 or more than that',(value)=>{
            if(!value) return false
            const today = new Date();
            const birthDate = new Date(value);
            if(!isNaN(birthDate.getTime())) return false;
            let age = today.getFullYear() - birthDate.getFullYear();
            const monthDiff = today.getMonth()-birthDate.getMonth();
            if(monthDiff <0 || (monthDiff === 0 && today.getDate() <birthDate.getDate()))
                age--;
            return age >=18;
        })
        .required('DOB is required'),
    sex:yup.string().required('Sex is required'),
    nationality:yup.string().required('Nationality is required'),
    nationalityId: yup.mixed().required('please upload at least one file')
        .test('fileSize','File size is too large. Please upload a file within 5MB',(fileVal)=>{
            const files = fileVal as File[];
            if(!files) return false
            for(let i =0; i< files.length;i++){
                if(files[i].size > FILE_SIZE) return false;
            }
            return true;
        }),
    address:yup.string().required('Please provide your residence address'),
    addrDoc: yup.mixed().required('Please upload at least one document')
        .test('fileSize','please upload a file with size less than 5MB',(val)=>{
            const fileVal = val as File[];
            if(!fileVal) return false;
            for(let i=0;i<fileVal.length;i++){
                if(fileVal[i].size > FILE_SIZE) return false
            }
            return true;
        }),
    userId:yup.string().required('Please provide a unique userId'),
    password:yup.string().required('Please provide password of min 6 lenght').min(6),
    cPassword:yup.string().required('please provide confirm password').oneOf([yup.ref('password')],'password must match'),
    accType:yup.string().required('Please select your acc Type'),
    isCreditCardRequired:yup.boolean().default(false).required(),
    isdebitCardRequired:yup.boolean().default(false).required(),
    isTnCAgreed:yup.boolean().oneOf([true],'You should accept the terms and conditions').required('You must accept terms'),
});

export const personalSchema = registerV1Schema
    .pick(['fName','lName','email','dob','sex','nationality','nationalityId','address','addrDoc','password','cPassword','userId']);

export const accSchema = registerV1Schema
    .pick(['accType','isCreditCardRequired','isdebitCardRequired']);

export const overviewSchema = registerV1Schema
    .pick(['isTnCAgreed']);