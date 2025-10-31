import stormyno from "../image/jeanstormyno.jpg";
import verified from "../assets/verified.png";
import xxx from "../assets/xxx.png";
import whitexxx from "../assets/xxxblack.png";
import dots from "../assets/threedots.png";
import { motion} from "framer-motion";
import Card from "./card";
import More from "./more";
import { useState } from "react";
import { AnimatePresence } from "framer-motion";

function Profile({onClose}){
    const [showmore,setshowmore]=useState(false);
    return (
      <>
        <motion.div
          className="fixed top-4 right-0 mt-12 h-screen  w-7/8 bg-white z-50"
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 100, x: 0 }}
          exit={{ opacity: 0, x: 100 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
        >
          <img
            src={xxx}
            alt=""
            className="h-10 w-10 absolute right-1 top-2"
            onClick={onClose}
          />
          <div className="w-full flex justify-center mt-12">
            <img
              src={stormyno}
              alt=""
              className="h-35 w-35 rounded-full border-red-600 border-4"
            />
          </div>
          <div className="flex justify-center">
            <div className="flex items-center">
              <h1 className="text-black text-2xl font-bold">Jean Stormynô</h1>
              <img src={verified} alt="" className="h-8 w-8" />
            </div>
          </div>
          <div className="text-black">
            <h1 className="text-center text-md font-bold">
              studied at university of Antananarivo
            </h1>
            <div className="flex justify-between p-4">
              <button className="h-10 w-28 bg-black text-white text-lg font-bold rounded-full">
                projet
              </button>
              <button className="h-10 w-28 bg-black text-white text-lg font-bold rounded-full">
                Message
              </button>
              <motion.button 
              initial={{scale:1}}
              whileTap={{scale:0.5}}
              transition={{duration:0.7,ease:"easeInOut"}}
              className="h-10 w-10 bg-black text-white text-lg font-bold rounded-full text-center" onClick={()=>setshowmore(!showmore)}>
                <img src={showmore?whitexxx:dots} alt="" />
              </motion.button>
            </div>
            {/* showmore */}
            {showmore && (
              <AnimatePresence>
                <More/>
            </AnimatePresence>
            )}
            {/* showmore */}
            
            
            <Card titre="Open to work " texte="devellopeurs react ,designer UI/UX "/>
            {/* opentowork */}
            {/* experiences */}
             <Card titre="Experiences" texte="devellopeurs react"/>
            {/* experiences */}
            {/* certifications */}

            {/* certifications */}
          
            {/* experiences */}
          </div>
        </motion.div>
      </>
    );
}
export default Profile;