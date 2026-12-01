import computerType  from '../../assets/computerType.avif'
import { useState } from "react"
import { FaTag } from "react-icons/fa"
import { BiBarcode } from "react-icons/bi";
import { AssetDetail } from '../devices/AssetDetail'
import { BsCpuFill } from "react-icons/bs"
import { PiDesktopTowerBold } from "react-icons/pi"
import { IoDesktop } from "react-icons/io5"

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

                <div id="modalHeader" className="flex py-1.5 pl-1.5 gap-2 border-b border-b-gray-300">
                    
                        <div id='imgCtnr'>
                            {/*<img src={computerType} className="w-20 h-20"/>*/}
                            <IoDesktop className="w-16 h-16"/>
                        </div>

                        <div className='flex flex-col mt-1.5 gap-1'>
                            <p className='font-bold leading-tight underline underline-offset-2'>{details.manufacturer} {details.model}</p>
                            {console.log(modalData.type)}
                            {modalData.type === 'Computer' && <p className='italic text-[15px] leading-tight'>{modalData.computerName}</p>}

                            <div className='flex gap-1'>
                                 <p className='flex gap-1 border rounded-lg px-1 text-[13px] leading-none py-0.5 justify-center items-center text-blue-700 border-blue-700 bg-blue-200'><FaTag className='text-[10px]'/>{modalData.assetTag}</p>
                                 <p className='flex gap-1 border rounded-lg px-1 text-[13px] leading-none py-0.5 justify-center items-center text-blue-700 border-blue-700 bg-blue-200'><BiBarcode/>{modalData.serialNo}</p>
                            </div>
                        </div>

                        <div>

                        </div>
           
                    
                </div>

                <div className='p-2 grid grid-cols-4 gap-2'>
                    <AssetDetail title="CPU" name={details.processor} icon={BsCpuFill}/>
                    <AssetDetail title="RAM" name="Intel i5" icon={BsCpuFill}/>
                    <AssetDetail title="Storage" name={details.storage} icon={BsCpuFill}/>
                    <AssetDetail title="Operating System" name={details.operatingSystem} icon={BsCpuFill}/>
                    <AssetDetail title="Ip Address" name={modalData.ipAddress} icon={BsCpuFill}/>
                    <AssetDetail title="MAC Address" name={modalData.macAddress} icon={BsCpuFill}/>
                    
                </div>

            </div>

        </div>

        </>
    )
}