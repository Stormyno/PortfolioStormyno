import { motion } from "framer-motion";
import { useState } from "react";
import Alert from "./alert";
import { AnimatePresence } from "framer-motion";
function More(){
    const [merci,setmerci]=useState(false)
    const showmessage=()=>{
      setmerci(true);
      setTimeout(() => {
        setmerci(false)
      }, 5000);
    }
    return (
      <>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="w-full h-60 flex justify-center relative top-0"
        >
          <div className="w-7/8 h-full border-2 border-black rounded-[5%]">
            <div>
              <div className="">
                <p className="text-center text-xl font-medium mt-6">
                  Telecharger Mon CV{" "}
                </p>
                <div className="flex mt-8 mb-8">
                  <p className="text-xl font-bold ml-8 mr-2">Type : </p>
                  <select
                    name=""
                    id=""
                    className="text-xl text-center font-medium"
                  >
                    <option value="">Designer</option>
                    <option value="">Develloper</option>
                    <option value="">Technicien</option>
                  </select>
                </div>
                <div className="w-full flex justify-center">
                  <button
                    className="h-10 w-40 bg-black text-white text-lg font-bold rounded-full"
                    onClick={showmessage}
                  >
                    Telecharger
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
        <AnimatePresence>
          {merci && (
            <Alert
              titre={"Merci"}
              message={
                "Merci pour votre honnorable collaboration j'ai hate de travailler avec vous!"
              }
              close={()=>setmerci(false)}
            />
          )}
        </AnimatePresence>
      </>
    );
}
export default More;