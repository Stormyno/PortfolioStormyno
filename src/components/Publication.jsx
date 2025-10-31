import stormyno from "../image/jeanstormyno.jpg";
import verified from "../assets/verified.png";
import love from "../assets/love.png";
import comment from "../assets/comment.png";
import kalip from "../assets/affiches.png";
import pub01 from "../image/pub01.png";
import { AnimatePresence } from "framer-motion";
import { motion } from "framer-motion";

function Publication({project}){
    return (
      <>
        {/* content01 modele*/}
        <div className="mt-16">
          <div className="flex w-full justify-center mt-4 mb-4 h-105 overflow-scroll">
            <div className="h-105 p-2 w-19/20 bg-[rgba(255,255,255,0.4)] border-2 border-black rounded-[5%]">
              {/* titre */}
              <h1 className="text-lg mt-4 mb-4 ml-2 font-bold text-red-600">
                {project.title}
              </h1>
              {/* image de presentation */}
              <AnimatePresence>
                <motion.img
                initial={{x:100 , opacity:0}}
                animate={{x:0 , opacity:1}}
                exit={{x:-100,opacity:0}}
                transition={{duration:0.6,ease:"easeInOut"}} 
                
                 src={project.image()}alt="" className="h-auto w-full" />
              </AnimatePresence>
              <div>
                {/* petit description du projet */}
                <p className="text-black text-xl my-4 mx-2">
                  {project.description}
                </p>
              </div>
              {/* partiebas */}
              <div className=" flex justify-between">
                <button className="h-9 flex items-center justify-center bg-black w-25 overflow-hidden rounded-full border-2 border-black"
                // onClick={project.image()}
                >
                  <p className="text-md font-bold text-center">Voir Plus</p>
                </button>
                <div className="flex gap-2">
                  <img
                    src={comment}
                    alt=""
                    className="h-10 w-10 rounded-full"
                  />
                  <img src={love} alt="" className="h-10 w-10 rounded-full" />
                </div>
              </div>
              {/* partiebas */}
            </div>
          </div>
        </div>
      </>
    );
}
export default Publication;