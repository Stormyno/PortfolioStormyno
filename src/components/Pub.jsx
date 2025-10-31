import searchlogo from '../assets/logo/search.png';
import homelogo from '../assets/logo/home.png';
import bureautique from '../assets/logo/bureautique.png';
import dev from '../assets/logo/dev.png';
import design from '../assets/logo/design.png';
import elec from '../assets/logo/elec.png';
function Pub(){
    return(<>
        <div className="pt-12 mt-12 bg-blue-900 flex flex-col justify-center items-center w-full h-150 mb-12 md:h-100">
            <h1 className='text-xl lg:text-4xl text-center'>Best plateform of learninig wherever and whenever you want</h1>
            <p className='text-lg lg:text-2xl mt-10 text-center'>get courses in your home and learn in your own</p>
            <div className='text-black mt-10 justify-center flex gap-2 bg-gray-200 items-center w-90 rounded-2xl lg:w-120 rounded-4xl'>
                <img className='h-12'src={searchlogo} alt="" />
                <input type="search" placeholder='looking for something ?' name="" id="" className="h-8 border-l-2 border-black w-100 pl-6 focus:outline-none" />
            </div>
            <div className=' mt-10 mb-15 grid grid-cols-3 gap-10 md:grid-cols-5 gap-12'>
                <div className='flex flex-col justify-center'>
                    <img src={homelogo} className='h-17 w-17 rounded-full' alt="" />
                    <p className='text-center'>Home</p>
                </div>
                <div className='flex flex-col justify-center'>
                    <img src={bureautique} className='h-17 w-17 rounded-full' alt="" />
                    <p>bureautique</p>
                </div>
                <div className='flex flex-col justify-center'>
                    <img src={dev} className='h-17 w-17 rounded-full' alt="" />
                    <p>programmation</p>
                </div>
                <div className='flex flex-col justify-center'>
                    <img src={design} className='h-17 w-17 rounded-full' alt="" />
                    <p>design</p>
                </div>
                <div className='flex flex-col justify-center'>
                    <img src={elec} className='h-17 w-17 rounded-full' alt="" />
                    <p>electronics</p>
                </div>
            </div>
            
        </div>
    </>)
}
export default Pub;