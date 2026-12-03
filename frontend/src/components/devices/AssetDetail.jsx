import { GrEdit } from "react-icons/gr"
export function AssetDetail({title, name, icon:Icon}){
    return(
        <>  <div className="border border-gray-500 border-t-4 border-t-blue-700 rounded-md w-35 h-15 px-1">
            
                <div className="flex w-full h-full items-center">
                    <span className="justify-center">
                        <Icon className="text-[22px] mr-auto"/>
                    </span>
                    <span className="flex flex-col items-center">
                        <p className="text-[15px] font-medium ">{title}</p>
                        <p className="text-[15px] font-medium">{name}</p>       
                    </span>
                    
                </div>
               
            </div>
        </>
    )
}