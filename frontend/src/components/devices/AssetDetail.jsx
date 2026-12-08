import { GrEdit } from "react-icons/gr"
export function AssetDetail({title, name, icon}){
    return(
<<<<<<< HEAD
        <>  <div className="border border-gray-200 shadow-md shadow-gray-300 bg-blue-100 rounded-md w-11/12 h-5/5 px-1">
            
                <div className="flex w-full h-full items-center gap-2">
                    <span className="justify-center">
                        <img src={icon} className="w-full h-8"/>
=======
        <>  <div className="border border-gray-500 border-t-4 bg-white border-t-blue-700 rounded-md w-11/12 h-[8s0%] px-1">
            
                <div className="flex w-full h-full items-center gap-2">
                    <span className="justify-center border-r pr-1">
                        <img src={icon} className="w-8 h-8"/>
>>>>>>> 2148b0281808e80a912d5b25cc9cec3ec69d70c6
                    </span>
                    <span className="flex flex-col">
                        <p className="text-[13px] text-black leading-tight">{title}</p>
                        <p className="text-[11px] text-black font-medium leading-tight">{name}</p>       
                    </span>
                    
                </div>
               
            </div>
        </>
    )
}