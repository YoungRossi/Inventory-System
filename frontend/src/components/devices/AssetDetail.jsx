import { GrEdit } from "react-icons/gr"
export function AssetDetail({title, name, icon:Icon}){
    return(
        <>  <div className="border border-gray-500 border-t-4 border-t-blue-700 rounded-md w-30 h-20 px-1">
            
                <div className="">
                    <span className="flex items-center">
                        <Icon className="text-[22px] mr-auto"/>
                        <p className="text-[15px] font-medium ">{title}</p>
                        <GrEdit className="ml-auto"/>
                    </span>
                    
                </div>
                <span>
                    <p className="text-[15px] font-medium">{name}</p>
                </span>
            </div>
        </>
    )
}