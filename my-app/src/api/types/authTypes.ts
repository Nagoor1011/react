export interface RegisterReq  {
    name:string;
    email:string;
    password:string;
    userId:string;
}

export interface LoginReq {
    email:string;
    password:string;
}

export interface LoginRes {
    token:string;
    user:any;
}

export interface RegisterV2Req { 
    fName:string,
    lName:string,
    email:string,
    dob:string,
    sex:string,
    nationality:string,
    nationalityId :any,
    address:string,
    addrDoc: any,
    userId:string,
    password:string,
    cPassword:string,
    accType:string,
    isCreditCardRequired:boolean,
    isdebitCardRequired:boolean,
    isTnCAgreed:boolean,
}

export interface RegisterV2Res {
    message:string,
    accountNumber:string,
    IbanNumber:string
}
