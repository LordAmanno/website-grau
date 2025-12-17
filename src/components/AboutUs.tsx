const AboutUs = () => {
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
                <span className="text-sm font-medium">Despre Noi</span>
              </div>
            </div>

            <h1 className="text-6xl md:text-7xl font-black mb-6">
              Partenerul Tău de Încredere în
              <span className="block mt-2 bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                Logistica Cerealelor & Semințelor
              </span>
            </h1>

            <p className="text-xl text-gray-300 max-w-2xl leading-relaxed">
              Cu peste 15 ani de experiență, ne-am construit reputația pe fiabilitate, calitate și servicii excepționale în industria transportului de cereale și semințe.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
              <div>
                <h2 className="text-5xl font-black text-gray-900 mb-6">Povestea Noastră</h2>
                <div className="space-y-4 text-lg text-gray-600 leading-relaxed">
                  <p>
                    Fondată în 2010, AgroTransport a început cu o misiune simplă: să ofere fermierilor și cumpărătorilor de cereale servicii de transport fiabile, axate pe calitate, în care să aibă încredere. Ceea ce a început ca o flotă mică de trei camioane a crescut într-o operațiune națională cu peste 200 de vehicule.
                  </p>
                  <p>
                    Fondatorii noștri au recunoscut o lacună critică pe piața logisticii agricole. Cerealele și semințele necesită manipulare specializată, sincronizare precisă și îngrijire meticuloasă pentru a menține calitatea de la fermă la cumpărător. Companiile tradiționale de transport tratau produsele agricole ca orice altă marfă, dar noi știam mai bine.
                  </p>
                  <p>
                    Astăzi, suntem mândri să fim specialistul lider în transportul de cereale și semințe, servind fermieri, silozuri de cereale, companii de semințe și cumpărători internaționali în toată țara și în întreaga lume.
                  </p>
                </div>
              </div>

              <div className="relative">
                <div className="bg-gradient-to-br from-green-600 to-emerald-600 rounded-2xl p-8 text-white">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="text-center">
                      <div className="text-5xl font-black mb-2">15+</div>
                      <div className="text-green-100">Ani de Experiență</div>
                    </div>
                    <div className="text-center">
                      <div className="text-5xl font-black mb-2">200+</div>
                      <div className="text-green-100">Vehicule în Flotă</div>
                    </div>
                    <div className="text-center">
                      <div className="text-5xl font-black mb-2">1000+</div>
                      <div className="text-green-100">Livrări Lunare</div>
                    </div>
                    <div className="text-center">
                      <div className="text-5xl font-black mb-2">99%</div>
                      <div className="text-green-100">Rată La Timp</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mb-20">
              <h2 className="text-5xl font-black text-gray-900 mb-12 text-center">Misiunea & Valorile Noastre</h2>
              
              <div className="grid md:grid-cols-3 gap-8">
                <div className="border-l-4 border-green-600 pl-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Misiunea Noastră</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Să conectăm producătorii agricoli cu cumpărătorii prin servicii de transport fiabile, axate pe calitate, care păstrează integritatea produsului și oferă valoare excepțională.
                  </p>
                </div>

                <div className="border-l-4 border-emerald-600 pl-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Viziunea Noastră</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Să fim cel mai de încredere nume în logistica cerealelor și semințelor, stabilind standardul industriei pentru calitate, fiabilitate și servicii pentru clienți.
                  </p>
                </div>

                <div className="border-l-4 border-green-600 pl-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Angajamentul Nostru</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Fiecare transport primește aceeași îngrijire și atenție meticuloasă, fie că este vorba de un singur camion sau de un export internațional cu mai multe containere.
                  </p>
                </div>
              </div>
            </div>

            <div className="mb-20">
              <h2 className="text-5xl font-black text-gray-900 mb-12 text-center">Valori Fundamentale</h2>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-gray-50 rounded-2xl p-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-green-600 to-emerald-600 rounded-xl flex items-center justify-center mb-6">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Integritate</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Operăm cu transparență și onestitate completă în fiecare interacțiune. Cuvântul nostru este legământul nostru și livrăm fiecare promisiune pe care o facem.
                  </p>
                </div>

                <div className="bg-gray-50 rounded-2xl p-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-green-600 to-emerald-600 rounded-xl flex items-center justify-center mb-6">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Excelență</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Ne străduim pentru excelență în fiecare aspect al serviciului nostru, de la întreținerea echipamentelor până la comunicarea cu clienții, asigurând cele mai înalte standarde de calitate.
                  </p>
                </div>

                <div className="bg-gray-50 rounded-2xl p-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-green-600 to-emerald-600 rounded-xl flex items-center justify-center mb-6">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Fiabilitate</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Rata noastră de livrare la timp de 99% vorbește de la sine. Înțelegem că sincronizarea este critică pe piețele agricole și nu te dezamăgim niciodată.
                  </p>
                </div>

                <div className="bg-gray-50 rounded-2xl p-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-green-600 to-emerald-600 rounded-xl flex items-center justify-center mb-6">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Focalizare pe Client</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Succesul tău este succesul nostru. Mergem dincolo de așteptări pentru a înțelege nevoile tale unice și a oferi soluții personalizate care funcționează pentru tine.
                  </p>
                </div>
              </div>
            </div>

            <div className="mb-20">
              <h2 className="text-5xl font-black text-gray-900 mb-12 text-center">Certificări & Conformitate</h2>

              <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-12 text-white">
                <div className="grid md:grid-cols-3 gap-8">
                  <div className="text-center">
                    <div className="w-20 h-20 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold mb-2">Certificare ISO 9001</h3>
                    <p className="text-gray-300">Standarde internaționale de management al calității</p>
                  </div>

                  <div className="text-center">
                    <div className="w-20 h-20 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold mb-2">Conformitate Siguranță Alimentară</h3>
                    <p className="text-gray-300">Conformitate completă cu siguranța alimentară</p>
                  </div>

                  <div className="text-center">
                    <div className="w-20 h-20 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold mb-2">Licențiat & Asigurat</h3>
                    <p className="text-gray-300">Acoperire completă de asigurare marfă</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-5xl font-black text-gray-900 mb-12 text-center">De Ce Să Alegi AgroTransport?</h2>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-4xl font-black text-green-600 mb-3">Specializat</div>
                  <p className="text-gray-600">Focalizare exclusivă pe logistica cerealelor și semințelor</p>
                </div>

                <div className="text-center">
                  <div className="text-4xl font-black text-green-600 mb-3">Experimentat</div>
                  <p className="text-gray-600">15+ ani în transportul agricol</p>
                </div>

                <div className="text-center">
                  <div className="text-4xl font-black text-green-600 mb-3">Național</div>
                  <p className="text-gray-600">Acoperire în toate regiunile majore de cereale</p>
                </div>

                <div className="text-center">
                  <div className="text-4xl font-black text-green-600 mb-3">Global</div>
                  <p className="text-gray-600">Capabilități de export internațional</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-900 text-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-5xl font-black mb-6">Devino Partenerul Nostru Astăzi</h2>
            <p className="text-xl text-gray-300 mb-10">
              Experimentează diferența pe care logistica specializată de cereale și semințe o poate face pentru afacerea ta. Hai să discutăm cum putem servi nevoile tale de transport.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/contact" className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-8 py-4 rounded-lg font-bold text-lg hover:shadow-xl hover:shadow-green-500/30 transition-all duration-300 transform hover:scale-105">
                Contactează-ne
              </a>
              <a href="/services" className="bg-white text-gray-900 px-8 py-4 rounded-lg font-bold text-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                Vezi Serviciile
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
