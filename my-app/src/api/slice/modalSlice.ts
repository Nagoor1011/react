import { createSlice, PayloadAction } from "@reduxjs/toolkit"

interface iModal {
    isOpenModal: boolean,
    desc: string,
    title: string,
    primaryBtn: string,
    secondaryBtn: string,
}

const initialState: iModal = {
    isOpenModal: false,
    desc: '',
    title: '',
    primaryBtn: '',
    secondaryBtn: '',
}


function updateState<T>(state:T,payload:Partial<T>) {
    (Object.keys(payload) as(keyof T)[]).forEach((key) => {
        if(payload[key] !== undefined)
            state[key] = payload[key] as T[typeof key];
    })
}

const modalSlice = createSlice({
    name: 'appModal',
    initialState,
    reducers: {
        showModal: (state, action: PayloadAction<Partial<iModal>>) => {
            updateState(state,action?.payload);
        },
        hideModal : (state) => {
            state.isOpenModal =false;
            state.desc = '';
            state.primaryBtn ='';
            state.title = '';
            state.secondaryBtn=''
        }
        
    }
})

export const {showModal,hideModal} = modalSlice.actions;
export const modalReducer = modalSlice.reducer;