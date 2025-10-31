import { Link } from "react-router-dom"

export default function Navbar() {
  return (
    <header class="bg-gray-950 shadow-md sticky top-0 z-50">
              <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div class="flex justify-between items-center py-4">

                      {/* <!-- Logo --> */}
                      <div class="text-2xl font-bold text-white flex-shrink-0">
                          <span class="block md:hidden">🌀</span>
                          <span class="hidden md:block">Array()</span>
                      </div>

                      {/* <!-- Menu Desktop --> */}
                      <nav class="hidden md:flex space-x-6 transition-all duration-300">
                          <link to= "" class="hover:text-blue-400 transition duration-200">Accueil</link>
                          <link to= "/About" class="hover:text-blue-400 transition duration-200">À propos</link>
                          <link to= "" class="hover:text-blue-400 transition duration-200">Services</link>
                          <link to= "" class="hover:text-blue-400 transition duration-200">Contact</link>
                      </nav>

                      {/* <!-- Connexion bouton / icône profil --> */}
                      <div class="hidden md:block">
                          <link to= "" class="bg-blue-600 hover:bg-blue-700 transition px-4 py-2 rounded-full">
                              Connexion
                          </link>
                      </div>
                      {/* <!-- Bouton mobile hamburger scroll --> */}
                      <div class="md:hidden ml-2">
                          <button id="menu-btn" class="text-white focus:outline-none">
                              <svg xmlns="http://www.w3.org/2000/svg" id="menu-icon"
                                  class="h-6 w-6 transition-transform duration-300" fill="none" viewBox="0 0 24 24"
                                  stroke="currentColor">
                                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                      d="M4 6h16M4 12h16M4 18h16" />
                              </svg>
                          </button>
                      </div>
                  </div>

                  {/* <!-- Menu mobile --> */}
                  <div id="mobile-menu" class="fade-slide hidden md:hidden flex-col space-y-2 pb-4 px-2">
                      <link to= "" class="mr-4 hover:text-blue-400 transition">Accueil</link>
                      <link to= "" class="mr-4 hover:text-blue-400 transition">À propos</link>
                      <link to= "" class="mr-4 hover:text-blue-400 transition">Services</link>
                      <link to= "" class="mr-4 hover:text-blue-400 transition ">Contact</link>
                      <link to= "" class="bg-blue-600 hover:bg-blue-700 text-center py-2 ml-4 transition">
                          Connexion
                      </link>
                  </div>
              </div>
          </header>
  )
}
