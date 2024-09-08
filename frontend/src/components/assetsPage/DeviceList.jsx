
import { InputField } from "../assetsPage/InputField";
import { DeviceCard } from "../devices/DeviceCard";
import { DeviceListModal } from "../modals/DeviceListModal";

import { TbDatabaseSearch } from "react-icons/tb";
import { PiDesktopTower, PiPrinter, PiLaptop } from "react-icons/pi";
import { RiNetworkFill } from "react-icons/ri";
import { MdOutlineTabletMac } from "react-icons/md";
import { FaLaptop, FaTags, FaTabletAlt} from "react-icons/fa";
import { BsDatabaseAdd } from "react-icons/bs";
import { VscCloseAll } from "react-icons/vsc";
import { TfiPrinter } from "react-icons/tfi"
import { Hp } from '@thesvg/react'
import { IoBarcodeSharp } from "react-icons/io5"
import DesktopIcon from '../../assets/Workstation.png'
import PrinterIcon from '../../assets/Print.png'
import LaptopIcon from '../../assets/LaptopIcon.png'
import BgCoverImg from '../../assets/BgCoverImg.png'
import DatabaseSearchIcon from '../../assets/DatabaseSearchIcon.png'




import { useState, useEffect, useMemo } from "react";
import axios from 'axios'
import { ImBarcode } from "react-icons/im";


export function DeviceList({ refreshAssets }) {
    const [showModal, setShowModal] = useState(false)
    const [modalData, setModalData] = useState({})
    const [searchText, setSearchText] = useState("");
    const [selectedType, setSelectedType] = useState("All");
    const [assets, setAssets] = useState([]);
    const [loading, setLoading] = useState(true);


    async function getAllAssets() {

        try {

            const result = await axios.get("/assets");

            setAssets(result.data);

        } catch (err) {

            console.log("Error Retrieving Data: ", err);

        } finally {

            setLoading(false);

        }

    }


    useEffect(() => {

        getAllAssets();

    }, [refreshAssets]);


    function displayItems(type) {

        setSelectedType(type);

    }


    // Filter assets based on selected category and search input
    const assetsListData = useMemo(() => {

        const search = searchText.toLowerCase().trim();

        return assets.filter((asset) => {

            // Get the appropriate nested device details
            const details = asset.type === "Computer"
                ? asset.computerDetails
                : asset.printerDetails;


            // Category filtering
            const matchesType =
                selectedType === "All" ||
                asset.type?.toLowerCase() === selectedType.toLowerCase();


            // Search filtering
            const searchableFields = [
                details?.manufacturer,
                details?.model,
                asset.assetTag,
                asset.serialNo,
                asset.computerName,
                asset.printerName,
                asset.ipAddress
            ];

            const matchesSearch = searchableFields.some((field) =>
                String(field ?? "").toLowerCase().includes(search)
            );


            // Both conditions must be satisfied
            return matchesType && matchesSearch;

        });

    }, [assets, searchText, selectedType]);

    function showAssetDetails(asset){
        setModalData(asset)
        setShowModal(true)

    }

    return (

        
        <div
            className=""
        >
                {showModal && <DeviceListModal modalData={modalData} setShowModal={setShowModal} />}
            <div
                className="flex flex-col bg-white rounded-lg shadow-xlh-[120vh] max-h-150 min-h-150"
            >

                {/* Header */}
                <div className="flex gap-1 border-b border-gray-200 bg-white rounded-t-md px-2 py-1 items-center bg-cover bg-center bg-no-repeat"
                     style={{
                        backgroundImage: `url(${BgCoverImg})`
                     }}   >

                    <img src={DatabaseSearchIcon} className="w-8 h-8"/>

                    <div className="flex flex-col w-full pb-1">
                        <p className="font-medium text-black">
                            Device List
                        </p>

                        <p className="text-[12px] text-black leading-none">
                            List of devices from the database 
                        </p>
                    </div>
                </div>


                {/* Search */}
                <div className="mx-3 mt-4">

                    <InputField
                        placeholder="Search device manufacturer or model..."
                        icon={TbDatabaseSearch}
                        onChange={setSearchText}
                        value={searchText}
                    />

                </div>


                {/* Catalogue */}
                <div className="flex flex-col flex-1 gap-2 border border-gray-100 bg-white rounded-md shadow-lg shadow-gray-300 pb-2 m-3 h-[370px] overflow-hidden">

                    {/* Category buttons */}
                    <div className="flex h-8 gap-5 w-full items-center justify-center bg-blue-100 border-b border-gray-200">
                            <button
                            onClick={() => displayItems("All")}
                            className={`flex border rounded-lg font-medium text-xs h-6 items-center gap-1 px-2   ${
                                selectedType === "All" ? "bg-blue-400 text-white border-blue-200 hover:scale-100 cursor-default" :
                                 "bg-white border-gray-200 text-blue-400 hover:bg-blue-400 hover:text-white hover:border-blue-400 cursor-pointer"
                            }`}
                        >
                            All <p className={selectedType === "All" && "rounded-2xl bg-white text-blue-500 px-1 text-[11px]"}>{selectedType === "All" && assetsListData.length}</p>
                        </button>
                       
                            <button
                            onClick={() => displayItems("Computer")}
                            className={`flex border rounded-lg font-medium text-xs h-6 items-center gap-1 px-2  ${
                                selectedType === "Computer" ? "bg-blue-400 text-white border-blue-200 hover:scale-100 cursor-default" :
                                 "bg-white border-gray-200 text-blue-400 hover:bg-blue-400 hover:text-white hover:border-blue-400 cursor-pointer"
                            }`}
                        >
                            <PiDesktopTower className="text-[20px]" />
                            Computer <p className={selectedType === "Computer" && "rounded-2xl bg-white text-blue-500 px-1 text-[11px]"}>{selectedType === "Computer" && assetsListData.length}</p>
                        </button>
                        
                        <button
                            onClick={() => displayItems("Printer")}
                            className={`flex border rounded-lg font-medium text-xs h-6 items-center gap-1 px-2 ${
                                selectedType === "Printer" ? "bg-blue-400 text-white border-blue-200 hover:scale-100 cursor-default" :
                                 "bg-white border-gray-200 text-blue-400 hover:bg-blue-400 hover:text-white hover:border-blue-400 cursor-pointer"
                            } `}
                        >
                            <TfiPrinter className="text-[14px] items-center" />
                            Printers <p className={selectedType === "Printer" && "rounded-4xl bg-white text-blue-500 px-1 text-[11px] justify-center items-center"}>{selectedType === "Printer" && assetsListData.length}</p>
                        </button>
                    </div>

                    <div className="flex flex-col flex-1 min-h-0 overflow-y-auto
                        gap-2 px-2 pb-3">
                            {assetsListData.length > 0 ? (
                                assetsListData.map((asset) => {
                                    const details = asset.type === "Computer"
                                        ? asset.computerDetails
                                        : asset.printerDetails;

                                    return (
                                        <div key={asset._id }
                                            onClick={() => showAssetDetails(asset)}
                                            className="cursor-pointer border border-gray-200 h-13 rounded-md flex flex-col gap-1.5 shadow-lg shadow-gray-400 bg-white
                                            hover:scale-102 "
                                        >
                                            <div className="flex leading-tight gap-1 mx-1 mt-1 rounded-b-md items-center">
                                                <span className=" p-0.5 rounded justify-center bg-blue-50">
                                                        {asset.type === "Computer" ? (
                                                            details.formFactor === "Desktop" ? (
                                                                <img src={DesktopIcon} className="w-8 h-8" />
                                                            ) : details.formFactor === "Laptop" ? (
                                                                <img src={LaptopIcon} className="w-6 h-6" />
                                                            ) : details.formFactor === "Tablet" ? (
                                                                <FaTabletAlt className="text-[30px] text-black" />
                                                            ) : (
                                                                <PiDesktopTower className="text-[30px] text-black" />
                                                            )
                                                        ) : (
                                                            <img src={PrinterIcon} className="w-8 h-8" />
                                                        )}
                                                </span>
                                                
                                                <div className="text-[9px]">
                                                    <div className="flex flex-col">
                                                        <p className='text-[12px] text-black font-medium underline leading-tight'>{details?.manufacturer} {details?.model}</p>
                                                        <p className='text-[10px] text-black italic leading-tight'>{asset.computerName}</p>
                                                    </div>
                                                </div>
                                            </div>
                                                
                                            <div className={`flex border-t border-gray-100 h-6 gap-3 -mt-1 pl-2 bg-blue-200 leading-tight w-full`}>
                                                <span className=" flex items-center gap-1">
                                                    <FaTags className="text-[12px] text-blue-500" />        
                                                    <p className="text-[12px] text-black leading-tight">{asset.assetTag}</p>
                                                </span>
                                                
                                                <span className=" flex items-center gap-1">
                                                    <IoBarcodeSharp className="text-[13px] text-blue-500" />        
                                                    <p className="text-[12px] text-black leading-tight">{asset.serialNo}</p>
                                                </span>
                                                
                                                <span className=" flex items-center gap-1">
                                                    <RiNetworkFill className="text-[14px] text-blue-500" />        
                                                    <p className="text-[clamp(10px,1cqw,12px)] text-black leading-tight">{asset.ipAddress}</p>
                                                </span>  
                                            </div>
                                            
                                        </div>
                                    );
                                })
                            ) : (
                                <div>
                                    <p>There are no assets on list</p>
                                </div>
                            )}
                            
                    </div>

                </div>

            </div>

        </div>
    );
}
