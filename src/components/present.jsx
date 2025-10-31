import { useState } from "react";
import stormyno from "../image/jeanstormyno.jpg";
import { motion } from "framer-motion";
function Present(){
    const [active,setactive]=useState("notactive");
    return (
    <>
        <div className='h-full block mt-16 md:flex items-center'>
            <div className="md:hidden">
                <h1 className="text-4xl text-center font-bold ">Jean Stormynô</h1>
                <p className="text-xl text-center">Ingenieur-Dévellopeur</p>
            </div>
            <div className="overflow-hidden"> 
                <motion.img animate={{scale:[1,1.1,1],opacity:[0.85,1,0.85]}}
                transition={{duration:3 ,repeat:Infinity,ease:"easeInOut"}} 
                
                src={stormyno} alt="image not found" className="h-auto w-full rounded-full lg:w-200"/>
            </div>
            <div className="">
                <div className="hidden sm:flex-1 justify-center">
                    <h1 className="text-8xl">Jean Stormynô</h1>
                    <div>
                        <p className="text-3xl">Ingenieur-Dévellopeur</p>
                    </div>
                </div>
                <p className="text-lg p-2">Passionné par la technologie, la physique et l'innovation,<br /> 
                je construis un pont entre la science et les solutions concrètes. <br /> 
                Mon objectif : créer des projets utiles, puissants et futuristes, 
                accessibles à tous.
                </p>
    
            </div>
            <div className=" flex justify-between mt-10">
                <button className="h-12 w-30 bg-black rounded-full text-white text-sm text-center font-bold" onClick={()=>window.alert(active)}>
                    Voir Mes projets
                </button>
                <button className="h-12 w-30 bg-black rounded-full text-white text-sm text-center font-bold cursor-pointer" onClick={()=>setactive("actived")}>
                    Me contactez
                </button>
            </div>
        </div>
    
    </>)
}
export default Present;