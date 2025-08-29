import React, { useState } from "react";
import Tesseract from "tesseract.js";

export const PassportReader: React.FC=()=>{
    const [formData,setFormData] = useState({
        name:'',
        // passportnumber:'',
        // expireDate:'',
        // dob:''
    });
    const [isLoading,setIsLoading] = useState(false);

    const handleFileUpload = async (e:React.ChangeEvent<HTMLInputElement>) =>{
        const file = e.target.files?.[0];
        if(!file) return ;
        setIsLoading(true);
        try{
            const fileUrl = URL.createObjectURL(file);
            const {data:{text}} = await Tesseract.recognize(fileUrl,"eng");
            console.log(text,"text from file")

            const nameMatch = text.match(/Given Name\(s\)[\s:]*\n([A-Za-z\s]+)/i);
            console.log(nameMatch,"name match");
            setFormData({
                name:nameMatch ? nameMatch[1].trim() : 'Test'
            })
        }catch(err){
            console.log(err,"err");
        }
        setIsLoading(false);
    }
    return(
        <div className="p-4 max-w-md mx-auto">
            <input type="file" accept="image/*" onChange={handleFileUpload} 
                className="mb-4 border p-2 rounded w-full"
            />
            {isLoading && <div className="mb-4 text-blue-500">processing... </div>}
            <form className="space-y-4">
                <div>
                    <label className="block text-sm font-medium">Name</label>
                    <input type="text" readOnly value={formData?.name} />
                </div>
            </form>
        </div>
    )
}

export default PassportReader;