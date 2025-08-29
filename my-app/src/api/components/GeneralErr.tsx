import ReactDOM from "react-dom";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../store";
import { hideModal } from "../slice/modalSlice";

// interface dialogProp {
//     title?:string;
//     description:string;
//     onClose:()=>void;
//     isOpen: boolean;
// }

const DialogComp : React.FC = () =>{
  const dispatch = useDispatch();
  const {isOpenModal,title,desc,primaryBtn,secondaryBtn} = useSelector((state:RootState) => state.modal);
  console.log(isOpenModal,"is Open modal");
  const portalRoot = document.getElementById('portal-root')
  if(!portalRoot) return null;
  if(!isOpenModal) return null;
  return ReactDOM.createPortal(
   <div className="fixed inset-0 bg-gray-500/75 flex items-center justify-center z-50">
      <div className="bg-white px-5 py-4 rounded shadow-lg max-w-md w-full mx-2">
        {title && <h2 className="font-semibold p-2 my-3 text-red-500">{title}</h2>}
        {desc && <div className="font-normal px-2 py-3 text-black">{desc}</div>}
        {primaryBtn && <div className="flex justify-end px-3">
          <button
            className="bg-slate-500 rounded-sm text-black px-3 py-1 hover:bg-slate-600 transition"
            onClick={()=>dispatch(hideModal())}
          >
            {primaryBtn}
          </button>
        </div>}
        {secondaryBtn && <div className="flex justify-end px-3">
          <button
            className="bg-slate-500 rounded-sm text-black px-3 py-1 hover:bg-slate-600 transition"
          >
            {secondaryBtn}
          </button>
        </div>}
      </div>
    </div>
  ,portalRoot)
}

export default DialogComp;