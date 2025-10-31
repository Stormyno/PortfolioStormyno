import React from "react";
import FormStatique from "../components/FormStatique";
import { useState } from "react";
import Message from "../components/Message";
import { AnimatePresence } from "framer-motion";


import "../style/contact.css";

function Contact()
{
   const  [showit,setshowit]=useState(false);
  const Envoyer =(e)=>{
    e.preventDefault();
    setshowit(true);
    setTimeout(() => {
      setshowit(false)
    }, 3000);
  }
 

  return (
    <>
      {/* <Message /> */}
      <section id="contact" className="bg-[#dad30e] text-white py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-6">Contactez-moi</h2>
          <p className="text-center text-pink-250 font-bold text-lg mb-12">
            Une idée ? Un projet ? Discutons-en !
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* <!-- Formulaire --> */}
            <form className="space-y-6" onSubmit={Envoyer}>
              <div>
                <label className="block text-black text-md font-bold mb-1">
                  Nom
                </label>
                <input
                  type="text"
                  required
                  placeholder="Votre nom"
                  className="w-full px-4 py-3 rounded bg-white text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
              <div>
                <label className="block text-black text-md font-bold mb-1">
                  Email
                </label>
                <input
                  type="text"
                  required
                  placeholder="exemple@domaine.com"
                  className="w-full px-4 py-3 rounded bg-white text-black  placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
              <div>
                <label className="block text-black text-md font-bold mb-1">
                  Message
                </label>
                <textarea
                  rows="5"
                  required
                  placeholder="Votre message ici..."
                  className="w-full px-4 py-3 rounded bg-white text-black  placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-black hover:bg-blue-700 transition py-3 rounded font-semibold"
                
              >
                Envoyer le message
              </button>
            </form>
            { showit && (
              <AnimatePresence mode="wait">
                  <Message onOK={()=>setshowit(false)} />
              </AnimatePresence>
              )}

            {/* <!-- Infos ou carte --> */}
            <div className="space-y-6 text-gray-400">
              <div>
                <h3 className="text-xl font-semibold text-black  mb-2">
                  Mes coordonnées
                </h3>
                <p className="text-black">
                  Email :{" "}
                  <a
                    href="jeanstormyno@gmail.com"
                    className="text-black hover:underline"
                  >
                    jeanstormyno@gmail.com
                  </a>
                </p>
                <p className="text-black">Tel : +261 38 41 056 03</p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-white mb-2">
                  Où me trouver ?
                </h3>
                {/* <button
                  onClick={() => setLike(!Like)}
                  className={
                    Like
                      ? "bg-red-500 text-center w-25 h-10 text-white text-xl cursor-pointer"
                      : "bg-blue-500 text-center w-25 h-10 text-white text-xl cursor-pointer"
                  }
                >
                  {Like ? "Dislike" : "Like"}
                </button> */}

                {/* <iframe className="w-full h-64 rounded"
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1994.0155282787573!2d47.5322664!3d-18.8791905!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x21f07f94b3219b45%3A0x5c51dc4c9a4c70f9!2sUniversité%20d&#39;Antananarivo!5e0!3m2!1sfr!2smg!4v1700000000000"
                                    style="border:0;" allowfullscreen="" loading="lazy"></iframe> */}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
 
}

export default Contact;
