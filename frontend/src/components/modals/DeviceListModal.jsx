import computerType  from '../../assets/computerType.avif'
import { useState } from "react"

export function DeviceListModal({ modalData, setShowModal }){
    const details = modalData.type === "Computer"
                ? modalData.computerDetails
                : modalData.printerDetails;

    return(
        <>
         <div
            className="flex-col fixed inset-0 bg-black/20 z-50 flex items-center justify-center"
            onClick={() => setShowModal(false)}
        >

            <div
                className="flex flex-col bg-blue-100  w-[90vw] max-w-150
                h-[75vh] max-h-125 min-h-100 rounded-x-lg rounded-b-lg shadow-xl border-t-4 border-t-blue-500"
                onClick={(e) => e.stopPropagation()}
            >

                <div id="modalHeader" className="flex py-1.5 pl-1.5 gap-1.5 border-b border-b-gray-300">
                    <div id='imgCtnr '>
                        <img src={computerType} className="w-20 h-20"/>
                    </div>

                    <div className='flex flex-col mt-1.5'>
                        <p className='font-bold leading-tight'>{details.manufacturer} {details.model}</p>
                        {console.log(modalData.type)}
                        {modalData.type === 'Computer' && <p className='italic text-[15px] leading-tight'>{modalData.computerName}</p>}
                    </div>

                </div>          
                
            </div>

        </div>

        </>
    )
}