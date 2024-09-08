import { GrEdit } from "react-icons/gr"
export function AssetDetail({title, name, icon}){
    return(
        <>  <div className="border border-gray-200 bg-gray-100 rounded-md w-11/12 h-[8s0%] py-2 px-1
            shadow-md shadow-gray-500
        ">
            
                <div className="flex w-full h-full items-center gap-2">
                    <span className="justify-center rounded-4xl bg-blue-200 p-0.5">
                        <img src={icon} className="w-8 h-8"/>
                    </span>
                    <span className="flex flex-col">
                        <p className="text-[13px] text-black leading-tight font-bold">{title}</p>
                        <p className="text-[11px] text-black leading-tight italic">{name}</p>       
                    </span>
                    
                </div>
               
            </div>
        </>
    )
}