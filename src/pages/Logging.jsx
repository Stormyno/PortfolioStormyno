
import Publucation from "../components/Publication";
import { useState } from "react";
import pub01 from "../image/pub01.png";
import pub02 from "../image/pub02.png";
import pub03 from "../image/pub03.png";
import alert from "../components/alert";
import Alert from "../components/alert";
const project = {
    title:'Reconnaissance Automatique',
    description:"technologies: OpenCV -pyzbar -react - django (Js + Python)",
    template01:pub01,
    template02:pub02,
    template03:pub03,
    // image : (self)=>{
    //   // const [out,setout]=useState(this.template);
    //   // if(out===this.template){
    //   //   setTimeout(() => {
    //   //     alert("0")
    //   //     setout(this.templatee)
    //   //   }, 2000);
    //   // }else{
    //   //   setTimeout(() => {
    //   //     alert("1");
    //   //     setout(this.template)
    //   //   }, 2000);
    //   // }
    //   alert(self.title);
    // }
    // image : function(){
    //   alert(this.title);
    // }
    //rehefa fonction fleché dia self no ampiasaina aulieu de this ra fonction tsotra de mety ny this 
    image:function () {
        const [sortie,setsortie]=useState(this.template01);
        if(sortie==this.template01){
          setTimeout(()=>{
            setsortie(this.template02);
          },3000)
        }else if(sortie==this.template02){
          setTimeout(()=>{
            setsortie(this.template03)
          },3000);
        }else{
          setTimeout(() => {
            setsortie(this.template01)
          }, 3000);
        }
        // console.log(sortie)
        return sortie;
    } 
      
}

function Logging(){
    return (
      <>
      
       <Publucation project={project} />
     
      </>
    );
}
export default Logging;