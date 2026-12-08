import computerType  from '../../assets/Workstation.png'
import { useState } from "react"
import { FaTag } from "react-icons/fa"
import { BiBarcode } from "react-icons/bi";
import { AssetDetail } from '../devices/AssetDetail'
import { BsCpuFill } from "react-icons/bs"
import { PiDesktopTowerBold } from "react-icons/pi"
import { IoDesktop } from "react-icons/io5"

import CpuIcon from '../../assets/CpuIcon.png'
import NetworkCardIcon from '../../assets/NetworkCardIcon.png'
import MotherboardIcon from '../../assets/MotherboardIcon.png'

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
                className="flex flex-col bg-blue-50 w-[90vw] max-w-150
                h-[75vh] max-h-125 min-h-100 rounded-lg shadow-xl shadow-gray-800"
                onClick={(e) => e.stopPropagation()}
            >

                <div id="modalHeader" className="flex py-1.5 pl-1.5 gap-2 border-b border-b-gray-300">
                    
                        <div id='imgCtnr'>
                            <img src={computerType} className="w-20 h-20"/>
                        </div>

                        <div className='flex flex-col mt-1.5 gap-1'>
                            <p className='font-bold text-black leading-tight underline underline-offset-2'>{details.manufacturer} {details.model}</p>
                                {modalData.type === 'Computer' && <p className='italic text-[15px] text-black leading-tight'>{modalData.computerName}</p>}

                            <div className='flex gap-1'>
                                 <p className='flex gap-1 border rounded-lg px-1 text-[13px] leading-none py-0.5 justify-center items-center text-blue-700 border-blue-700 bg-blue-200'><FaTag className='text-[10px]'/>{modalData.assetTag}</p>
                                 <p className='flex gap-1 border rounded-lg px-1 text-[13px] leading-none py-0.5 justify-center items-center text-blue-700 border-blue-700 bg-blue-200'><BiBarcode/>{modalData.serialNo}</p>
                            </div>
                        </div>

                        <div>

                        </div>
           
                    
                </div>
                    <div id='mainDetailsBdy' className='flex flex-col w-full h-full p-4 gap-3'>

                        <div id='networkSection' className='flex flex-col bg-white rounded-lg p-2 shadow-lg shadow-gray-500 border-t-4 border-t-blue-500'>
                            <div className='flex gap-1'>
                                <img src={NetworkCardIcon} className='w-[5%] h-full'/>
                                <p className='text-black text-[15px] font-medium'>Network Details</p>
                            </div>
                            <div className='p-2 grid md:grid-cols-3 sm:grid-cols-2'>
                                <AssetDetail title="CPU" name={details.processor} icon={CpuIcon}/>
                                <AssetDetail title="RAM" name="Intel i5" icon={BsCpuFill}/>
                                <AssetDetail title="Storage" name={details.storage} icon={BsCpuFill}/>
                            </div>
                        </div>

                        <div id='hardwareSection' className='flex flex-col gap-1 bg-white rounded-lg p-2 shadow-lg shadow-gray-500 border-t-4 border-t-blue-500'>
                            <div className='flex gap-1'>
                                <img src={MotherboardIcon} className='w-[4.5%] h-full'/>
                                <p className='text-black text-[15px] font-medium'>Hardware Details</p>
                            </div>
                            <div className='p-2 grid md:grid-cols-4 sm:grid-cols-2'>
                                <AssetDetail title="CPU" name={details.processor} icon={CpuIcon}/>
                                <AssetDetail title="RAM" name="Intel i5" icon={BsCpuFill}/>
                                <AssetDetail title="Storage" name={details.storage} icon={BsCpuFill}/>      
                            </div>
                        </div>

                        <div id='hardwareSection' className='flex flex-col gap-1 bg-white rounded-lg p-2 shadow-lg shadow-gray-500 border-t-4 border-t-blue-500'>
                            <div className='flex gap-1'>
                                <img src={MotherboardIcon} className='w-[4.5%] h-full'/>
                                <p className='text-black text-[15px] font-medium'>Assignment Information</p>
                            </div>
                            <div className='p-2 grid md:grid-cols-4 sm:grid-cols-2'>
                                <AssetDetail title="CPU" name={details.processor} icon={CpuIcon}/>
                                <AssetDetail title="RAM" name="Intel i5" icon={BsCpuFill}/>
                                <AssetDetail title="Storage" name={details.storage} icon={BsCpuFill}/>      
                            </div>
                        </div>
                        
                    </div>
                    

            </div>

        </div>

        </>
    )
}