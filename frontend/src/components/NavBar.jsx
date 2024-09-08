import addItem from '..//assets/addItem.png'
import BgCoverImg from '../assets/BgCoverImg.png'
import DatabaseCloudIcon from '../assets/DatabaseCloudIcon.png'
import NasIcon from '../assets/NasIcon.png'

export function NavBar(){
    return(
        <>
        <div id="navBarctnr" className="w-full h-13 grid grid-cols-1 bg-white md:grid-cols-[33%_34%_33%] bg-cover bg-center bg-no-repeat"
            style={{
                backgroundImage: `url(${BgCoverImg})`
            }}
        >
            <div id="leftCtnr" className="flex gap-2 items-center px-4">
                <div id="imgctnr">
                    <img src={NasIcon} className='w-9 h-9' />
                </div>
                <div id="titlesCtnr" className="flex flex-col gap-y-0">
                    <p className='text-[16px] text-black font-medium'>Add New Asset</p>
                    <p className='text-xs text-black'>Lets add an assest to your inventory</p>
                </div>
            </div>

            <div id="midctnr" className=''>

            </div>   

            <div id="rightctnr" className=''>

            </div>
        </div> 

        
        </>
    )
}