import React from "react";
import { useDeletePayeeMutation, useGetPayeesQuery } from "../featuresApi/managePayeeApi";
import {PlusIcon,TrashIcon,PencilIcon} from '@heroicons/react/24/outline'
interface Payee {
    accNumber:string,
    iban:string,
    fullName:string,
    nickName:string
}
const ManagePayee : React.FC = () =>{
    const {data, isLoading}= useGetPayeesQuery();
    const [deletedPayee,{isLoading:isDeleting}] = useDeletePayeeMutation();
    const handleEdit = (updatedPayee:Payee) =>{
        console.log(updatedPayee);
    };

    const handleDelete = (accNumber:string)=>{
        console.log(accNumber);
    }


    return(
        <div className="p-6">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-semibold">My Payees</h2>
                <div className=" flex justify-end p-4">
                    <button className="bg-blue-600 text-white px-4, py-2 rounded-sm hover:bg-blue-700 transition">
                        <PlusIcon className=" h-5 w-5 mr-2" />
                            Add Payee
                     </button>
                </div>

            </div>
            <div className="grid gird-cols-5 gap-4 bg-gray-100 p-3 rounded-t text-xs font-semibold uppercase tracking-wide">
                  <div>Account Number</div>
                  <div>IBAN</div>
                  <div>Name</div>
                  <div>Nick Name</div>
                  <div>Actions</div>
            </div>
            <div className="grid grid-cols-5 gap-5 bg-white rounded-b shadow divide-y divide-gray-200">
                {data?.length && data.map((payee)=>(
                    <React.Fragment  key={payee.accNumber}>
                        <div className="px-4 py-3 text-sm text-gray-700">{payee.accNumber}</div>
                        <div className="px-4 py-3 text-sm text-gray-700">{payee.iban}</div>
                        <div className="px-4 py-3 text-sm text-gray-700">{payee.fullName}</div>
                        <div className="px-4 py-3 text-wm text-gray-700">{payee.nickName}</div>
                        <div className="px-4 py-3 flex space-x-4">
                            <button aria-label={`Edit ${payee.fullName}`}
                                className="text-gray-600 hover:text-blue-600 transition" onClick={()=>handleEdit(payee)}>
                                    <PencilIcon className="h-5 w-5" />
                            </button>
                            <button aria-label={`Delete ${payee.fullName}`}
                                className="text-gray-600 hover:text-blue-600 transition" onClick={()=>handleDelete(payee.accNumber)}
                                
                                >
                                    <TrashIcon className="h-5 w-5" />
                                </button>
                        </div>
                    </React.Fragment>
                ))}
            </div>
        </div>
    )
    
}
export default ManagePayee;
