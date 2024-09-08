import { useState } from 'react'
import { toast } from 'sonner'
import axios from 'axios'
import computerType from '../../assets/computerType.avif'
import BgCoverImg from '../../assets/BgCoverImg.png'

import { InputField } from './InputField'
import { InputSelectField } from './InputSelectField'


import { GrAddCircle } from "react-icons/gr"
import { BsFillCpuFill, BsMemory, BsFillDeviceHddFill, BsWindows, BsDeviceHddFill, BsDatabaseAdd, BsDatabaseUp} from "react-icons/bs"
import { FaComputer } from "react-icons/fa6"
import { ImPrinter } from "react-icons/im"
import { FaWindows, FaDroplet } from "react-icons/fa6"
import { HiMiniCpuChip } from "react-icons/hi2"
import { LiaMemorySolid, LiaBarcodeSolid } from "react-icons/lia"
import { SiDell, SiHp } from "react-icons/si"
import { PiDesktopTowerBold, PiBarcodeDuotone } from "react-icons/pi"
import { TiPrinter } from "react-icons/ti"
import { VscCloseAll } from "react-icons/vsc"

export function CatalogueSelect(){
    const [btnClicked, setBtnClicked] = useState(false)
    const [isComputer, setIsComputer] = useState(true)

    const [type, setType] = useState('Computer')
    const [formFactor, setFormFactor] = useState('')
    const [manufacturer, setManufacturer] = useState('')
    const [model, setModel] = useState('')
    const [cpu, setCpu] = useState('')
    const [memory, setMemory] = useState('')
    const [storage, setStorage] = useState('')
    const [os, setOs] = useState('')
    const [functionality, setFunctionality] = useState('')
    const [colour, setColour] = useState('')
    const [printTech, setPrintTech] = useState('')
    const [toner, setToner] = useState('')

    function clearForm(){
    setType('')
    setFormFactor('')
    setManufacturer('')
    setModel('')
    setCpu('')
    setMemory('')
    setStorage('')
    setOs('')
    setPrintTech('')
    setFunctionality('')
    setColour('')
    setToner('')

}
    async function submitForm(e) {
    e.preventDefault();

    const device = isComputer
        ? {
            type: "Computer",
            formFactor,
            manufacturer,
            model,
            cpu,
            memory,
            storage,
            os
        }
        : {
            type: "Printer",
            manufacturer,
            model,
            functionality,
            printTech,
            colour,
            toner
        };

    try {
        const result = await axios.post('/devices', device)
        if(result.data) toast.success(`Successfully Added New ${device.type}`)
        console.log(device)
        console.log(result.data)
        clearForm()
    } catch (err) {
        toast.error(`Error: ${device.type} was not added`)
        console.log(err.response?.data || err.message)

    }

    
}



    return(
        <>
        {!btnClicked ? (
            <>
            <div className="flex flex-col w-full shadow-lg shadow-gray-400 rounded-lg bg-white">
            <div className="flex gap-2 w-full p-2 bg-cover bg-center bg-no-repeat rounded-t-lg"
                style={{
                    backgroundImage:`url(${BgCoverImg})`
                }}
            >
                <BsDatabaseAdd className="text-[30px] md:text-[25px] text-blue-600"/>
                <div className="flex flex-col -mt-1" >
                    <p className=" text-sm md:text-xs font-medium text-black">Device Catalogue</p>
                    <p className="text-xs md:text-[11px] text-black">Add new device models to the catalogue </p>
                </div>
            </div>
                
            <div className='px-3 pb-3'>
                <div className="flex mt-3 gap-2 border border-gray-300 rounded-lg p-3 bg-blue-100">
                <img src={computerType} className="w-[45%] h-[45%]"/>
                <div className="flex flex-col gap-2 mt-3 md:mt-0">
                    
                    <div className='flex gap-1'><SiDell className='text-[23px] md:text-[16px]'/><p className="text-xs md:text-[11px]"> Optiplex 7010 </p></div> 
                    <div className='flex gap-1'><BsFillCpuFill className ='text-[20px] md:text-[16px]'/><p className="text-xs md:text-[11px]">Intel Core i5 13500f</p></div>
                    <div className='flex gap-1'><BsMemory className ='text-[20px] md:text-[16px]'/><p className="text-xs md:text-[11px]">RAM: 16GB</p></div>
                     <div className='flex gap-1'><BsFillDeviceHddFill className='text-[20px] md:text-[16px]'/><p className="text-xs md:text-[11px]">SSD: 512GB</p></div>
                     <div className='flex gap-1'><BsWindows className='text-[20px] md:text-[16px]'/><p className="text-xs md:text-[11px]">Windows 11</p></div>
                </div>
            </div>
            </div>
            

        </div>

        <button onClick={()=>{setBtnClicked(true)}} className='flex justify-center items-center w-full h-8 rounded-md bg-blue-500 hover:bg-blue-700 hover:shadow-xl
         hover:scale-100 text-white text-sm md:text-xs mt-2 shadow-md shadow-gray-500'><GrAddCircle className='text-sm mr-1'/>Add new device</button>
        </>
        ):(
            <div className="flex flex-col w-full shadow-lg shadow-gray-700 rounded-md gap-2 bg-white">
                <div className="flex mt-2 gap-2 ml-2 border-b border-gray-200">
                    <BsDatabaseAdd className="text-[30px] text-blue-600 "/>
                    <div className="flex flex-col -mt-1" >
                        <p className=" text-sm font-medium">Device Catalogue</p>
                        <p className="text-xs">Add new device models to the catalogue </p>
                    </div>
                    <VscCloseAll className='text-lg text-red-500 ml-auto mr-2 hover:shadow-lg hover:scale-105 hover:shadow-red-200' onClick={()=>{setBtnClicked(false)}}/>
                </div>

                 <div id='contentDiv' className='flex w-full justify-center gap-3 px-2'>
                                    <button onClick={() => setIsComputer(true)} id="computerAssetBtn" 
                                        className={`text-sm group mt-2 flex h-7 w-45 items-center justify-center gap-3 rounded-md shadow shadow-gray-400 hover:bg-blue-700 hover:shadow-xl hover:scale-103 transition-colors duration-200 
                                            ${
                                                isComputer
                                                    ? "bg-blue-500 text-sm"
                                                    : "bg-gray-100 hover:bg-blue-500"
                                            }`}
                                        >
                                        <FaComputer
                                            className={`text-[20px] ${
                                                isComputer
                                                    ? "text-white"
                                                    : "text-gray-400 group-hover:text-white"
                                            }`}
                                        />
                                        <p
                                            className={`font-medium ${
                                                isComputer
                                                    ? "text-white"
                                                    : "text-gray-400 group-hover:text-white"
                                            }`}
                                        >
                                            Computer
                                        </p>
                                    </button>
                                    <button onClick={() => setIsComputer(false)} id="printerAssetBtn" 
                                        className={`group text-sm mt-2 flex h-7 w-45 items-center justify-center gap-3 rounded-md shadow shadow-gray-400 transition-colors duration-200 hover:bg-blue-700 hover:shadow-xl hover:scale-103 
                                            ${
                                                !isComputer
                                                    ? "bg-blue-500"
                                                    : "bg-gray-100 hover:bg-blue-500"
                                            }`}
                                    >
                                        <ImPrinter
                                            className={`text-[20px] ${
                                                !isComputer
                                                    ? "text-white"
                                                    : "text-gray-400 group-hover:text-white"
                                            }`}
                                        />
                                        <p
                                            className={`font-medium ${
                                                !isComputer
                                                    ? "text-white"
                                                    : "text-gray-400 group-hover:text-white"
                                            }`}
                                        >
                                            Printer
                                        </p>
                                    </button>
                                    </div>

                                    <div id="formCtnr" className="w-full p-2">
                                                        {isComputer ? (<>
                                                        <form className="" onSubmit={submitForm}>
                                                           <div className='border border-blue-200 rounded-md p-2 grid grid-cols-1 md:grid-cols-1 gap-3 items-center justify-center bg-blue-100'>
                                                            
                                                            <InputSelectField
                                                                label='Form Factor'
                                                                required={true}
                                                                value={formFactor}
                                                                onChange={setFormFactor}
                                                                options={
                                                                    [
                                                                        {label:'Desktop', value:'Desktop'},
                                                                        {label:'Laptop', value:'Laptop'},
                                                                        {label:'All in One (AIO)', value:'All in One (AIO)'},
                                                                        {label:'Tablet', value:'Tablet'},
                                                                        {label:'Thin Client', value:'Thin Client'}
                                                                    ]
                                                                }
                                                                icon={ PiDesktopTowerBold }   
                                                            />
                                    
                                                            <InputSelectField
                                                                id="Manufacturer"
                                                                label="Manufacturer"
                                                                value={manufacturer}
                                                                onChange={setManufacturer}
                                                                icon={SiDell}
                                                                required={true}
                                                                options={[
                                                                    { label:'DELL', value:'DELL' },
                                                                    { label:'HP', value:'HP' },
                                                                    { label:'Lenovo', value:'Lenovo' },
                                                                    { label:'Samsung', value:'Samsung' },
                                                                    { label:'Apple', value:'Apple' },
                                                                ]}
                                    
                                                            />
                                                            <InputField
                                                                id="Model"
                                                                label="Model"
                                                                placeholder='e.g. Optiplex 7040'
                                                                value={model}
                                                                onChange={setModel}
                                                                icon={LiaBarcodeSolid}
                                                                required={true}
                                                            />
                                        
                                                            <InputField
                                                                label='Processor'
                                                                placeholder='13th Gen Intel(R) Core(TM) i5-13500'   
                                                                value={cpu}
                                                                onChange={setCpu}
                                                                required={true}
                                                                icon={HiMiniCpuChip}
                                                            />
                                    
                                                            <InputSelectField
                                                                label='RAM Capacity'
                                                                value={memory}
                                                               onChange={setMemory}
                                                                options={[
                                                                    { label:'4GB', value:'4GB' },
                                                                    { label:'8GB', value:'8GB' },
                                                                    { label:'12GB', value:'12GB' },
                                                                    { label:'16GB', value:'16GB' },
                                                                    { label:'32GB', value:'32GB' },
                                                                ]}
                                                                required={true}
                                                                icon={LiaMemorySolid}
                                                            />
                                                            <InputSelectField
                                                                label='Storage Drive Capacity'
                                                                value={storage}
                                                                onChange={setStorage}
                                                                options={[
                                                                    { label:'64GB', value:'64GB' },
                                                                    { label:'128GB', value:'128GB' },
                                                                    { label:'256GB', value:'256GB' },
                                                                    { label:'512GB', value:'512GB' },
                                                                    { label:'1TB', value:'1TB' },
                                                                    { label:'2TB', value:'2TB' },
                                                                    { label:'3TB', value:'3TB' },
                                                                    { label:'4TB', value:'4TB' }
                                    
                                                                ]}
                                                                required={true}
                                                                icon={BsDeviceHddFill}
                                                            />
                                    
                                                            <InputSelectField
                                                                label='Operating System'
                                                                value={os}
                                                                onChange={setOs}
                                                                options={[
                                                                    { label:'Windows 10', value:'Windows 10' },
                                                                    { label:'Windows 11', value:'Windows 11' },
                                                                    { label:'Android', value:'Android' },
                                                                    { label:'macOS', value:'macOS' },
                                                                    { label:'Linux', value:'Linux' },
                                                                ]}
                                                                required={true}
                                                                icon={FaWindows}
                                                            />

                                                            <button type='submit' className='bg-blue-500 group text-sm mt-2 text-white flex h-7 w-45 items-center justify-center gap-3 rounded-md shadow shadow-gray-400 transition-colors duration-200 hover:bg-blue-700 hover:shadow-xl hover:scale-103'>
                                                               <BsDatabaseUp className='text-[25px] text-white'/> Save New Device
                                                            </button>
                                                        
                                                        </div>
                                                            
                                                            </form>
                                                        </>
                                                        ):(
                                                            <form className="" onSubmit={submitForm}>
                                                            <div className='grid grid-cols-1 md:grid-cols-1 gap-3 items-center justify-center border border-blue-200 p-2 rounded-md bg-blue-100'>
                                                                <InputSelectField
                                                                id="Manufacturer"
                                                                label="Manufacturer"
                                                                value={manufacturer}
                                                                onChange={setManufacturer}
                                                                icon={SiHp}
                                                                required={true}
                                                                options={[
                                                                    { label:'HP', value:'HP' },
                                                                    { label:'Xerox', value:'Xerox' },
                                                                    { label:'Zebra', value:'Zebra' },
                                                                    { label:'Brother', value:'Brother' },
                                                                ]}
                                    
                                                            />
                                                            <InputField
                                                                id="Model"
                                                                label="Model"
                                                                placeholder='e.g. HP LaserJet Enterprise M506n'
                                                                value={model}
                                                                onChange={setModel}
                                                                icon={LiaBarcodeSolid}
                                                                required={true}
                                                            />

                                                             <InputSelectField
                                                                label='Print Technology'
                                                                required={true}
                                                                value={printTech}
                                                                onChange={setPrintTech}
                                                                options={
                                                                    [
                                                                        {label:'Laser', value:'Laser'},
                                                                        {label:'Inkjet', value:'Inkject'},
                                                                        {label:'Thermal', value:'Thermal'},
                                                                       
                                                                    ]
                                                                }
                                                                icon={ TiPrinter }   
                                                            />
                                                             <InputSelectField
                                                                label='Printer Functionality'
                                                                required={true}
                                                                value={functionality}
                                                                onChange={setFunctionality}
                                                                options={
                                                                    [
                                                                        {label:'Mulitfunction', value:'Multifunction'},
                                                                        {label:'Print-Only', value:'Print-Only'}
                                                                       
                                                                    ]
                                                                }
                                                                icon={ TiPrinter }   
                                                            />
                                                           <InputSelectField
                                                                id="colour"
                                                                label="Color Capability"
                                                                value={colour}
                                                                onChange={setColour}
                                                                icon={FaDroplet}
                                                                required={true}
                                                                options={[
                                                                    { label:'Colour', value:'Colour' },
                                                                    { label:'Black/White (Monochrome)', value:'Black/White (Monochrome)' }
                                                                ]}
                                    
                                                            />
                                    
                                                            <InputField
                                                                label='Toner Model'
                                                                value={toner}
                                                                onChange={setToner}
                                                                placeholder='e.g. HP 414A/414X'   
                                                                required={true}
                                                                icon={PiBarcodeDuotone}
                                                            />

                                                            <button type='submit' className='bg-blue-500 group text-sm mt-2 text-white flex h-7 w-45 items-center justify-center gap-3 rounded-md shadow shadow-gray-400 transition-colors duration-200 hover:bg-blue-700 hover:shadow-xl hover:scale-103'>
                                                               <BsDatabaseUp className='text-[25px] text-white'/> Save New Device
                                                            </button>

                                                            </div>
                                                        
                                                        </form>
                                                        )
                                                        }
                                                    </div>
                                </div>
            
           )}
        </>
    )
}