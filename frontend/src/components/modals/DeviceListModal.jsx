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
                h-[75vh] max-h-125 min-h-100 rounded-lg shadow-xl"
                onClick={(e) => e.stopPropagation()}
            >

            <p>{details.manufacturer} {details.model}</p>      
                
            </div>

        </div>

        </>
    )
}