import React from "react";
import '../style/Global.css';

function Section(){
    return(<>
        <div className='h-80 w-2/3 mx-auto  sm:w-2/3  md:w-full mx-12 lg:w-full ' id="div1">
            <h1 className='text-red-700 mt-65 ml-10 text-4xl'>Video</h1>
        </div>
        <div className='h-80 w-2/3 mx-auto  sm:w-2/3 md:w-full lg:w-full ' id="div2">
            <h1 className='text-green-500 mt-65 ml-10 text-4xl'>Photo</h1>
        </div>
        <div className='h-80 w-2/3 mx-auto   sm:w-2/3 md:w-full lg:w-full ' id="div3">
            <h1 className='text-red-500 mt-65 ml-10 text-4xl'>Web</h1>
        </div>
        <div className='h-80 w-2/3 mx-auto sm:w-2/3 md:w-full lg:w-full 'id="div4">
            <h1 className='text-green-500 mt-65 ml-10 text-4xl'>Tech</h1>
        </div>
    </>)
}
export default Section;