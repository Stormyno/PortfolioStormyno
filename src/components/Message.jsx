import { motion } from "framer-motion";
function Message({onOK}){
    return(
        <>
        <motion.div 
        initial={{x:100 ,opacity:0}}
        animate={{x:0,opacity:1}}
        exit={{x:100,opacity:0}} 
        transition={{duration:0.4, ease:"easeInOut"}}
        className="fixed top-16 left-0 w-full h-screen bg-white flex flex-col items-center pl-8 pr-8">
                <p className="text-2xl text-black font-bold text-left mt-12 mb-12"></p>
                <p className="text-black text-xl font-bold text-left">
                  {/* Message Id :{Key.id}
                  {Key.secondindex}
                  {Key.index}{" "} */}
                  Merci pour votre message . <br/>
                  Je vous repondrais le plustôt possible .<br/>
                  <br/>
                  <br/>
                  <br/>
                  Stormyno Jean 
                </p>
                <button
                  onClick={onOK}
                  className="h-12 w-40 bg-black mt-12 text-center font-bold text-2xl b rounded-full cursor-pointer"
                >
                  OK
                </button>
        </motion.div>
        </>
    )
}
export default Message;