import { Link } from 'react-router-dom';

const About = () => {
  return (
    <section id="about" className="py-32 bg-gray-50 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-green-600 to-transparent"></div>

      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-20 items-start">
            <div className="lg:w-1/3 lg:sticky lg:top-32">
              <div className="space-y-4">
                <div className="inline-block px-4 py-1 bg-gray-900 text-white text-sm font-medium">
                  DESPRE NOI
                </div>
                <h2 className="text-5xl md:text-6xl font-black text-gray-900 leading-tight">
                  Livrăm Excelență
                </h2>
                <div className="w-20 h-1 bg-gradient-to-r from-green-600 to-emerald-600"></div>
              </div>
            </div>

            <div className="lg:w-2/3 space-y-16">
              <div className="space-y-6">
                <p className="text-2xl text-gray-700 leading-relaxed font-light">
                  Ne specializăm exclusiv în transportul de cereale și semințe, conectând producătorii cu cumpărătorii cu expertiză și fiabilitate de neegalat.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Flota noastră specializată și echipa experimentată înțeleg cerințele unice ale logisticii cerealelor și semințelor. De la grâu și porumb în vrac până la semințe de specialitate și leguminoase, oferim soluții personalizate care păstrează calitatea și asigură livrarea în siguranță.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Cu acoperire națională și capacități de transport internațional, gestionăm totul, de la livrări de la fermă la procesator până la operațiuni de import-export. Angajamentul nostru față de fiabilitate înseamnă că transporturile dumneavoastră de cereale și semințe ajung la timp, de fiecare dată.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-8">
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-br from-green-600 to-emerald-600 transform group-hover:scale-105 transition-transform duration-300"></div>
                  <div className="relative bg-white m-1 p-8">
                    <div className="text-6xl font-black text-gray-900 mb-2">15</div>
                    <div className="text-sm text-gray-600 uppercase tracking-wider">Ani Experiență</div>
                  </div>
                </div>

                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-600 to-green-600 transform group-hover:scale-105 transition-transform duration-300"></div>
                  <div className="relative bg-white m-1 p-8">
                    <div className="text-6xl font-black text-gray-900 mb-2">200</div>
                    <div className="text-sm text-gray-600 uppercase tracking-wider">Vehicule în Flotă</div>
                  </div>
                </div>
              </div>

              <div className="space-y-8">
                <div className="flex gap-6 items-start group cursor-pointer">
                  <div className="w-12 h-12 bg-gray-900 flex items-center justify-center flex-shrink-0 group-hover:bg-green-600 transition-colors duration-300">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">Fiabilitate Pe Primul Loc</h3>
                    <p className="text-gray-600 leading-relaxed">
                      Urmărire GPS, actualizări în timp real și asistență dedicată asigură că știți întotdeauna unde se află transportul dumneavoastră și când va ajunge.
                    </p>
                  </div>
                </div>

                <div className="flex gap-6 items-start group cursor-pointer">
                  <div className="w-12 h-12 bg-gray-900 flex items-center justify-center flex-shrink-0 group-hover:bg-green-600 transition-colors duration-300">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">Viteza Contează</h3>
                    <p className="text-gray-600 leading-relaxed">
                      Produsele agricole sensibile la timp necesită livrare rapidă. Rutele noastre optimizate și gestionarea prioritară mențin bunurile dumneavoastră în mișcare.
                    </p>
                  </div>
                </div>

                <div className="flex gap-6 items-start group cursor-pointer">
                  <div className="w-12 h-12 bg-gray-900 flex items-center justify-center flex-shrink-0 group-hover:bg-green-600 transition-colors duration-300">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">Calitate Garantată</h3>
                    <p className="text-gray-600 leading-relaxed">
                      Echipamentele specializate și manipulatorii instruiți asigură că cerealele și semințele dumneavoastră își mențin calitatea, nivelurile de umiditate și integritatea pe tot parcursul călătoriei.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-12">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-bold rounded-lg hover:shadow-xl hover:shadow-green-500/30 transition-all duration-300 transform hover:scale-105"
                >
                  Learn More About Us
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

