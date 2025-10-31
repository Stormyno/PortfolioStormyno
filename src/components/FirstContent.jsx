import image from '../image/1.jpg';
function FirstContent(){
    return (
      <>
              <section className="bg-[#dad30e] text-white py-20">
                <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            
                    {/* <!-- Texte de présentation --> */}
                    <div>
                        <h2 className="text-4xl font-bold mb-6 leading-tight">Qui suis-je ?</h2>
                        <p className="text-gray-300 text-lg mb-4">
                            Passionné par la technologie, la physique et l'innovation, je construis un pont entre la science et les
                            solutions concrètes. Mon objectif : créer des projets utiles, puissants et futuristes, accessibles à
                            tous.
                        </p>
                        <p className="text-gray-400">
                            Que ce soit à travers le développement web, les projets robotiques ou la recherche appliquée, je veux
                            faire de mes idées une réalité. Ce site est la vitrine de cette vision.
                        </p>
            
                        <div className="mt-6">
                            <a href="#contact" className="inline-block bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-full transition">
                                Me contacter
                            </a>
                        </div>
                    </div>
            
                    {/* <!-- Image ou illustration --> */}
                    <div className="flex justify-center">
                        <img src={image} alt="Projet futuriste"
                            className="rounded-xl shadow-xl w-full max-w-md"/>
                    </div>
            
                </div>
            </section>
            <section className="bg-gray-950 text-white py-20">
                <div className="max-w-6xl mx-auto px-6 text-center">
                    <h2 className="text-4xl font-bold mb-4">Mes Services</h2>
                    <p className="text-gray-400 mb-12 text-lg">Voici ce que je propose ou développe activement.</p>
            
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {/* <!-- Service 1 --> */}
                        <div className="bg-gray-800 rounded-xl p-6 hover:scale-105 cursor-pointer  transition transform duration-300">
                            <div className="text-blue-500 mb-4">
                                {/* <svg className="w-10 h-10 mx-auto" fill="none" stroke="currentColor" stroke-width="2"
                                    viewBox="0 0 24 24">
                                    <path d="M12 20h9"></path>
                                    <path d="M12 4h9"></path>
                                    <path d="M3 12h18"></path>
                                </svg> */}
                            </div>
                            <h3 className="text-xl font-semibold mb-2">Développement Web</h3>
                            <p className="text-gray-400">Sites web performants, sécurisés et modernes avec Tailwind CSS, HTML/CSS/JS ou
                                React.</p>
                        </div>
            
                        {/* <!-- Service 2 --> */}
                        <div className="bg-gray-800 rounded-xl p-6 hover:scale-105 cursor-pointer  transition transform duration-300">
                            <div className="text-blue-500 mb-4">
                                {/* <svg className="w-10 h-10 mx-auto" fill="none" stroke="currentColor" stroke-width="2"
                                    viewBox="0 0 24 24">
                                    <path d="M5 13l4 4L19 7"></path>
                                </svg> */}
                            </div>
                            <h3 className="text-xl font-semibold mb-2">Électronique embarquée</h3>
                            <p className="text-gray-400">Conception de systèmes embarqués avec microcontrôleurs, capteurs et
                                automatisation.</p>
                        </div>
            
                        {/* <!-- Service 3 --> */}
                        <div className="bg-gray-800 rounded-xl p-6 hover:scale-105 cursor-pointer transition transform duration-300">
                            <div className="text-blue-500 mb-4">
                                {/* <svg className="w-10 h-10 mx-auto" fill="none" stroke="currentColor" stroke-width="2"
                                    viewBox="0 0 24 24">
                                    <path
                                        d="M3 4a1 1 0 011-1h3.28a1 1 0 01.95.68l1.32 4.07A1 1 0 0010.5 8h8.72a1 1 0 01.95 1.32l-2 6A1 1 0 0117.3 16H8.12a1 1 0 01-.95-.68L5.5 9.33">
                                    </path>
                                </svg> */}
                            </div>
                            <h3 className="text-xl font-semibold mb-2">Recherche & Innovation</h3>
                            <p className="text-gray-400">Expérimentation scientifique, intelligence artificielle, et exploration des
                                technologies quantiques.</p>
                        </div>
                    </div>
                </div>
            </section>
            <section id="contact" className="bg-gray-900 text-white py-20">
                <div className="max-w-6xl mx-auto px-6">
                    <h2 className="text-4xl font-bold text-center mb-6">Contactez-moi</h2>
                    <p className="text-center text-gray-400 mb-12">Une idée ? Un projet ? Discutons-en !</p>
            
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            
                        {/* <!-- Formulaire --> */}
                        <form className="space-y-6">
                            <div>
                                <label className="block text-sm mb-1">Nom</label>
                                <input type="text" required placeholder="Votre nom"
                                    className="w-full px-4 py-3 rounded bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-600" />
                            </div>
                            <div>
                                <label className="block text-sm mb-1">Email</label>
                                <input type="email" required placeholder="exemple@domaine.com"
                                    className="w-full px-4 py-3 rounded bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-600" />
                            </div>
                            <div>
                                <label className="block text-sm mb-1">Message</label>
                                <textarea rows="5" required placeholder="Votre message ici..."
                                    className="w-full px-4 py-3 rounded bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-600"></textarea>
                            </div>
                            <button type="submit"
                                className="w-full bg-blue-600 hover:bg-blue-700 transition py-3 rounded font-semibold">
                                Envoyer le message
                            </button>
                        </form>
            
                        {/* <!-- Infos ou carte --> */}
                        <div className="space-y-6 text-gray-400">
                            <div>
                                <h3 className="text-xl font-semibold text-white mb-2">Mes coordonnées</h3>
                                <p>Email : <a href="jeanstormyno@gmail.com"
                                        className="text-blue-400 hover:underline">jeanstormyno@gmail.com</a></p>
                                <p>Tel : +261 38 41 056 03</p>
                            </div>
            
                            <div>
                                <h3 className="text-xl font-semibold text-white mb-2">Où me trouver ?</h3>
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
export default FirstContent;