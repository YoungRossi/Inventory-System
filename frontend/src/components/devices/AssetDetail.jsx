import { GrEdit } from "react-icons/gr"
export function AssetDetail({title, name, icon}){
    return(
        <>  <div className="border border-gray-200 shadow-md shadow-gray-300 bg-blue-100 rounded-md w-11/12 h-5/5 px-1">
            
                <div className="flex w-full h-full items-center gap-2">
                    <span className="justify-center">
                        <img src={icon} className="w-full h-8"/>
                    </span>
                    <span className="flex flex-col items-center">
                        <p className="text-[13px] text-black font-medium ">{title}</p>
                        <p className="text-[11px] text-black font-medium">{name}</p>       
                    </span>
                    
                </div>
               
            </div>
        </>
    )
}