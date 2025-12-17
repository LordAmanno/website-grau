const ServicesDetail = () => {
  return (
    <div className="min-h-screen bg-white">
      <section className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white py-32">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }}></div>
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl">
            <div className="inline-block mb-6">
              <div className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-r-full">
                <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                <span className="text-sm font-medium">Serviciile Noastre</span>
              </div>
            </div>

            <h1 className="text-6xl md:text-7xl font-black mb-6">
              Soluții Premium
              <span className="block mt-2 bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                De Transport
              </span>
            </h1>

            <p className="text-xl text-gray-300 max-w-2xl leading-relaxed">
              Servicii specializate de transport cereale și semințe concepute pentru a menține calitatea, a asigura siguranța și a livra la timp, de fiecare dată.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="mb-20">
              <h2 className="text-5xl font-black text-gray-900 mb-6">Condiții de Transport & Standarde de Calitate</h2>
              <p className="text-xl text-gray-600 leading-relaxed">
                Angajamentul nostru față de excelență înseamnă că transporturile tale de cereale și semințe primesc cel mai înalt nivel de îngrijire pe tot parcursul procesului de transport.
              </p>
            </div>

            <div className="space-y-16">
              <div className="border-l-4 border-green-600 pl-8">
                <div className="flex items-start gap-6 mb-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-green-600 to-emerald-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-3xl font-black text-gray-900 mb-4">Păstrarea Calității</h3>
                    <p className="text-lg text-gray-600 leading-relaxed mb-4">
                      Fiecare transport de cereale și semințe este gestionat cu precizie pentru a menține integritatea produsului de la origine la destinație. Echipamentele noastre specializate și personalul instruit asigură condiții optime pe tot parcursul transportului.
                    </p>
                    <ul className="space-y-3">
                      <li className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                          <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <span className="text-gray-700"><strong>Control Umiditate:</strong> Remorcile cu control climatic mențin niveluri optime de umiditate pentru a preveni deteriorarea și a păstra ratele de germinare pentru semințe.</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                          <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <span className="text-gray-700"><strong>Prevenirea Contaminării:</strong> Remorci curățate temeinic între încărcături și echipamente dedicate pentru cereale organice și de specialitate.</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                          <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <span className="text-gray-700"><strong>Gestionarea Temperaturii:</strong> Sisteme de monitorizare a temperaturii în timp real alertează echipa noastră la orice abateri de la condițiile optime.</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="border-l-4 border-emerald-600 pl-8">
                <div className="flex items-start gap-6 mb-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-emerald-600 to-green-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-3xl font-black text-gray-900 mb-4">Siguranță & Conformitate</h3>
                    <p className="text-lg text-gray-600 leading-relaxed mb-4">
                      Respectăm cele mai stricte standarde de siguranță și cerințe de reglementare pentru a ne asigura că transporturile tale îndeplinesc toate specificațiile de calitate și legale.
                    </p>
                    <ul className="space-y-3">
                      <li className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                          <svg className="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <span className="text-gray-700"><strong>Certificare ISO 9001:</strong> Standardele internaționale de management al calității asigură servicii consistente și fiabile.</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                          <svg className="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <span className="text-gray-700"><strong>Conformitate Siguranță Alimentară:</strong> Conformitate completă cu reglementările internaționale de siguranță alimentară.</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                          <svg className="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <span className="text-gray-700"><strong>Standarde Fitosanitare:</strong> Gestionare expertă a certificatelor și documentației fitosanitare internaționale.</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="border-l-4 border-green-600 pl-8">
                <div className="flex items-start gap-6 mb-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-green-600 to-emerald-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-3xl font-black text-gray-900 mb-4">Flotă & Echipamente</h3>
                    <p className="text-lg text-gray-600 leading-relaxed mb-4">
                      Flota noastră modernă este special concepută și întreținută pentru transportul de cereale și semințe, asigurând condiții optime și livrare fiabilă.
                    </p>
                    <ul className="space-y-3">
                      <li className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                          <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <span className="text-gray-700"><strong>Remorci Specializate:</strong> Remorci cu fund basculant, buncăre pentru cereale și vagoane acoperite concepute pentru transport cereale în vrac.</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                          <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <span className="text-gray-700"><strong>Control Climatic:</strong> Unități cu control de temperatură și umiditate pentru soiuri sensibile de semințe și produse organice.</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                          <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <span className="text-gray-700"><strong>Urmărire GPS:</strong> Urmărire locație în timp real și optimizare rute pentru eficiență maximă și transparență.</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                          <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <span className="text-gray-700"><strong>Întreținere Regulată:</strong> Programele de întreținere preventivă asigură că flota noastră funcționează la performanță maximă cu timp de nefuncționare minim.</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="border-l-4 border-emerald-600 pl-8">
                <div className="flex items-start gap-6 mb-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-emerald-600 to-green-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-3xl font-black text-gray-900 mb-4">Echipă de Experți</h3>
                    <p className="text-lg text-gray-600 leading-relaxed mb-4">
                      Profesioniștii noștri experimentați înțeleg cerințele unice ale logisticii de cereale și semințe, asigurând că marfa ta primește îngrijire expertă în fiecare etapă.
                    </p>
                    <ul className="space-y-3">
                      <li className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                          <svg className="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <span className="text-gray-700"><strong>Șoferi Certificați:</strong> Toți șoferii sunt certificați în transportul de cereale și primesc instruire continuă în protocoale de siguranță și calitate.</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                          <svg className="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <span className="text-gray-700"><strong>Specialiști în Logistică:</strong> Manageri de cont dedicați coordonează fiecare aspect al transportului tău de la ridicare la livrare.</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                          <svg className="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <span className="text-gray-700"><strong>Suport 24/7:</strong> Serviciu clienți non-stop și echipă de răspuns la urgențe disponibilă pentru nevoi urgente.</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-5xl font-black text-gray-900 mb-12 text-center">Portofoliul Nostru de Servicii</h2>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white rounded-2xl p-8 border-2 border-gray-100 hover:border-green-600 transition-all duration-300 hover:shadow-xl">
                <div className="w-16 h-16 bg-gradient-to-br from-green-600 to-emerald-600 rounded-xl flex items-center justify-center mb-6">
                  <span className="text-2xl font-black text-white">01</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Transport Cereale în Vrac</h3>
                <p className="text-gray-600 leading-relaxed">
                  Rețea de livrare națională pentru cereale în vrac incluzând grâu, porumb, orz, ovăz și orez. Gestionăm totul de la ridicări mici de la fermă până la transporturi comerciale la scară largă cu precizie și grijă.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-8 border-2 border-gray-100 hover:border-green-600 transition-all duration-300 hover:shadow-xl">
                <div className="w-16 h-16 bg-gradient-to-br from-green-600 to-emerald-600 rounded-xl flex items-center justify-center mb-6">
                  <span className="text-2xl font-black text-white">02</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Transport Semințe</h3>
                <p className="text-gray-600 leading-relaxed">
                  Manipulare specializată pentru toate tipurile de semințe incluzând semințe comerciale, de specialitate și certificate. Transportul cu control climatic menține condiții optime pentru a păstra ratele de germinare și viabilitatea semințelor.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-8 border-2 border-gray-100 hover:border-green-600 transition-all duration-300 hover:shadow-xl">
                <div className="w-16 h-16 bg-gradient-to-br from-green-600 to-emerald-600 rounded-xl flex items-center justify-center mb-6">
                  <span className="text-2xl font-black text-white">03</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Export Internațional</h3>
                <p className="text-gray-600 leading-relaxed">
                  Acoperire globală pentru operațiuni de export cereale și semințe. Gestionăm vămuirea, documentația fitosanitară și logistica internațională pentru a conecta produsele tale cu piețele mondiale fără probleme.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-8 border-2 border-gray-100 hover:border-green-600 transition-all duration-300 hover:shadow-xl">
                <div className="w-16 h-16 bg-gradient-to-br from-green-600 to-emerald-600 rounded-xl flex items-center justify-center mb-6">
                  <span className="text-2xl font-black text-white">04</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Depozitare & Antrepozitare</h3>
                <p className="text-gray-600 leading-relaxed">
                  Facilități de depozitare cu control climatic concepute special pentru cereale și semințe. Antrepozitare pe termen scurt și lung cu control al umidității, gestionare dăunători și sisteme complete de urmărire inventar.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-8 border-2 border-gray-100 hover:border-green-600 transition-all duration-300 hover:shadow-xl">
                <div className="w-16 h-16 bg-gradient-to-br from-green-600 to-emerald-600 rounded-xl flex items-center justify-center mb-6">
                  <span className="text-2xl font-black text-white">05</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Brokeraj Vamal</h3>
                <p className="text-gray-600 leading-relaxed">
                  Gestionare expertă a documentației vamale și conformității agricole. Navigăm reglementările internaționale, certificatele fitosanitare și standardele de calitate pentru transporturi transfrontaliere de cereale și semințe fără probleme.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-8 border-2 border-gray-100 hover:border-green-600 transition-all duration-300 hover:shadow-xl">
                <div className="w-16 h-16 bg-gradient-to-br from-green-600 to-emerald-600 rounded-xl flex items-center justify-center mb-6">
                  <span className="text-2xl font-black text-white">06</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Asigurare Marfă</h3>
                <p className="text-gray-600 leading-relaxed">
                  Acoperire completă care protejează marfa ta valoroasă de cereale și semințe. Liniște sufletească cu opțiuni complete de asigurare adaptate pentru mărfuri în vrac și cerințele lor unice de transport.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-900 text-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-5xl font-black mb-6">Gata Să Experimentezi Servicii Premium?</h2>
            <p className="text-xl text-gray-300 mb-10">
              Contactează-ne astăzi pentru a discuta nevoile tale de transport cereale și semințe. Echipa noastră este gata să ofere o soluție personalizată adaptată cerințelor tale.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#contact" className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-8 py-4 rounded-lg font-bold text-lg hover:shadow-xl hover:shadow-green-500/30 transition-all duration-300 transform hover:scale-105">
                Solicită o Ofertă
              </a>
              <a href="#calculator" className="bg-white text-gray-900 px-8 py-4 rounded-lg font-bold text-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                Calculează Costul
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesDetail;
