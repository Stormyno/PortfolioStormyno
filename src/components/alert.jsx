import Button from "./Mybutton";
import xxx from "../assets/xxx.png"
import { motion } from "framer-motion";
function Alert({titre,message,close}){

    return (
      <>
        {/* aspect-square :class css pour rendre le conteneur bien toujours carré */}
        <motion.div 
        initial={{opacity:0,scale:0}}
        animate={{opacity:1, scale:1}}
        exit={{opacity:0,scale:0}}
        transition={{duration:0.6,ease:"easeInOut"}}
        className="w-19/20 left-[2%] right-[2%] aspect-square p-[7%] rounded-[8%] h-auto bg-white fixed top-[20%] z-50">
          <img src={xxx} className="absolute  h-12 w-12 right-[5%] top-[4%]" alt="" onClick={close} />
          <h1 className="text-[200%] text-black font-bold text-center mt-[6%] mb-[10%]">
            {titre}
          </h1>
          <p className="text-[120%] font-medium text-black">
            {message}
          </p>
            <div className="w-full flex justify-center mt-[5%]">
                <Button value={"OK"} click={close}/>
            </div>
        </motion.div>
       
      </>
    );
}
export default Alert;