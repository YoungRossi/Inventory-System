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
import BgCoverImg from '../../assets/BgCoverImg.png'
import EthernetPortIcon from '../../assets/EthernetPortIcon.png'
import NetworkRouterIcon from '../../assets/NetworkRouterIcon.png'
import RamIcon from '../../assets/RamIcon.png'
import OperatingSystemIcon from '../../assets/OperatingSystemIcon.png'
import StorageIcon from '../../assets/StorageIcon.png'
import AssignedUserIcon from '../../assets/AssignedUserIcon.png'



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
                className="flex flex-col bg-white w-[90vw] max-w-150
                h-[75vh] max-h-125 min-h-100 rounded-lg shadow-xl shadow-gray-800"
                onClick={(e) => e.stopPropagation()}
            >

                <div id="modalHeader" className="flex py-1.5 pl-1.5 gap-2 border-b border-b-gray-300 bg-cover bg-center bg-no-repeat rounded-t-lg"
                      style={{
                            backgroundImage: `url(${BgCoverImg})`
                        }}  
                        >
                    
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
                    <div id='mainDetailsBdy' className='flex-1 min-h-0 overflow-y-auto
                    overflow-x-hidden w-full p-4 space-y-4 bg-blue-50'>

                        <div id='networkSection' className='flex flex-col rounded-lg
                                p-2 shadow-lg shadow-gray-500 bg-blue-100 gap-1'
                            >
                            <div className='flex gap-1'>
                                <img src={NetworkRouterIcon} className='w-[5%] h-full'/>
                                <p className='text-black text-[15px] font-medium'>Network Details</p>
                            </div>
                            <div className='p-2 grid md:grid-cols-3 bg-white sm:grid-cols-2 rounded-lg'>
                                <AssetDetail title="Ip Address" name={modalData.ipAddress} icon={EthernetPortIcon}/>
                                <AssetDetail title="Mac Address" name={modalData.macAddress} icon={NetworkCardIcon}/>
                                
                            </div>
                        </div>

                        <div id='hardwareSection' className='flex flex-col gap-1 bg-blue-100 rounded-lg p-2 shadow-lg shadow-gray-500'>
                            <div className='flex gap-1'>
                                <img src={MotherboardIcon} className='w-[4.5%] h-full'/>
                                <p className='text-black text-[15px] font-medium'>Hardware Details</p>
                            </div>
                            <div className='p-2 grid md:grid-cols-4 sm:grid-cols-2 bg-white rounded-md'>
                                <AssetDetail title="CPU" name={details.processor} icon={CpuIcon}/>
                                <AssetDetail title="RAM" name={details.ram} icon={RamIcon}/>
                                <AssetDetail title="Storage" name={details.storage} icon={StorageIcon}/>      
                                <AssetDetail title="OS" name={details.operatingSystem} icon={OperatingSystemIcon}/>      
                            </div>
                        </div>

                        <div id='userSection' className='flex flex-col gap-1 bg-blue-100 rounded-lg p-2 shadow-lg shadow-gray-500'>
                            <div className='flex gap-1'>
                                <img src={AssignedUserIcon} className='w-[4.5%] h-full'/>
                                <p className='text-black text-[15px] font-medium'>Assignment Information</p>
                            </div>
                            <div className='p-2 grid md:grid-cols-3 sm:grid-cols-2 bg-white rounded-md'>
                                <AssetDetail title="Assigned User" name={modalData.assignedUser} icon={CpuIcon}/>
                                <AssetDetail title="Institution" name={modalData.institution} icon={BsCpuFill}/>
                                <AssetDetail title="Department" name={modalData.department} icon={BsCpuFill}/>      
                            </div>
                        </div>
                        
                    </div>
                    

            </div>

        </div>

        </>
    )
}