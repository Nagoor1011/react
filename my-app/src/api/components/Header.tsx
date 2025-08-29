import {
  Disclosure,
  DisclosureButton,
  Popover,
  PopoverButton,
  PopoverPanel,
  Transition,
} from "@headlessui/react";
import { UserCircleIcon } from "@heroicons/react/24/outline";
import { useNavigate } from "react-router-dom";

const menuItems = [
  { name: "Dashboard", path: "/dashboard" },
  { name: "Pay & Transfer", path: "/register" },
  { name: "Services", path: "/login" },
];

export const Header : React.FC =()=> {
  // const navigate = useNavigate();
  const handleNavigation = (path: string) => {
    // navigate(path);
  };

  return (<></>
    // <div className="w-full bg-blue-400 text-xl text-black">
    //   <Disclosure<any> as="nav" className="flex justify-between items-center px-4 py-3">
    //     <div className="flex space-x-4">
    //       {menuItems.map((item) => (
    //         <DisclosureButton
    //           key={item.path}
    //           as="button"
    //           onClick={() => handleNavigation(item.path)}
    //           className="px-2 py-1 hover:bg-blue-300 rounded"
    //         >
    //           {item.name}
    //         </DisclosureButton>
    //       ))}
    //     </div>

    //     <div className="relative">
    //       <Popover>
    //         {({ 
    //           open }) => (
    //           <>
    //             <PopoverButton className="focus:outline-none">
    //               <UserCircleIcon className="h-6 w-6" />
    //             </PopoverButton>

    //             <Transition
    //               show={open}
    //               enter="transition ease-out duration-200"
    //               enterFrom="opacity-0 translate-y-1"
    //               enterTo="opacity-100 translate-y-0"
    //               leave="transition ease-in duration-150"
    //               leaveFrom="opacity-100 translate-y-0"
    //               leaveTo="opacity-0 translate-y-1"
    //             >
    //               <PopoverPanel className="absolute right-0 z-10 mt-2 w-48 bg-white border rounded shadow">
    //                 <ul className="py-2 text-black">
    //                   <li
    //                     className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
    //                     onClick={() => handleNavigation("/settings")}
    //                   >
    //                     Settings
    //                   </li>
    //                   <li
    //                     className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
    //                     onClick={() => handleNavigation("/signout")}
    //                   >
    //                     Sign Out
    //                   </li>
    //                 </ul>
    //               </PopoverPanel>
    //             </Transition>
    //           </>
    //         )}
    //       </Popover>
    //     </div>
    //   </Disclosure>
    // </div>
  );
}

export default Header
