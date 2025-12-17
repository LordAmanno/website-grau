const WhyUs = () => {
  return (
    <section id="why-us" className="py-32 bg-gray-900 text-white relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-green-600 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-600 rounded-full blur-3xl"></div>
        </div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <div className="inline-block px-4 py-1 bg-white text-gray-900 text-sm font-medium mb-4">
              DE CE SĂ NE ALEGEȚI
            </div>
            <h2 className="text-5xl md:text-6xl font-black mb-6">
              Ce Ne Diferențiază
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Servicii de top în industrie susținute de ani de expertiză în logistica cerealelor și semințelor.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 mb-20">
            <div className="space-y-12">
              <div className="relative pl-20">
                <div className="absolute left-0 top-0 text-7xl font-black text-green-600 opacity-20">01</div>
                <h3 className="text-3xl font-bold mb-4">Excelență Certificată</h3>
                <p className="text-gray-400 leading-relaxed text-lg">
                  Complet licențiați și asigurați cu certificare ISO 9001. Conformitatea noastră cu standardele internaționale asigură că marfa dumneavoastră este gestionată cu cel mai înalt nivel de profesionalism și siguranță.
                </p>
              </div>

              <div className="relative pl-20">
                <div className="absolute left-0 top-0 text-7xl font-black text-green-600 opacity-20">02</div>
                <h3 className="text-3xl font-bold mb-4">Echipă de Experți</h3>
                <p className="text-gray-400 leading-relaxed text-lg">
                  Șoferi experimentați și specialiști în logistică care înțeleg manipularea cerealelor și semințelor. Echipa noastră este instruită în controlul umidității, prevenirea contaminării și tehnici de păstrare a calității.
                </p>
              </div>
            </div>

            <div className="space-y-12">
              <div className="relative pl-20">
                <div className="absolute left-0 top-0 text-7xl font-black text-emerald-600 opacity-20">03</div>
                <h3 className="text-3xl font-bold mb-4">Garanție La Timp</h3>
                <p className="text-gray-400 leading-relaxed text-lg">
                  Rată de livrare la timp de 99% susținută de angajamentul nostru față de fiabilitate. Înțelegem că sincronizarea este critică pe piețele de cereale și ne respectăm promisiunile.
                </p>
              </div>

              <div className="relative pl-20">
                <div className="absolute left-0 top-0 text-7xl font-black text-emerald-600 opacity-20">04</div>
                <h3 className="text-3xl font-bold mb-4">Cel Mai Bun Raport Calitate-Preț</h3>
                <p className="text-gray-400 leading-relaxed text-lg">
                  Prețuri competitive fără a compromite calitatea. Operațiunile noastre eficiente și rutele optimizate înseamnă economii de costuri pe care le transmitem direct către dumneavoastră.
                </p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-green-600 to-emerald-600 transform -skew-y-2"></div>
            <div className="relative bg-white text-gray-900 p-12 md:p-16">
              <div className="max-w-4xl mx-auto text-center">
                <h3 className="text-4xl md:text-5xl font-black mb-6">
                  Gata Să Vă Transformați Logistica?
                </h3>
                <p className="text-xl text-gray-600 mb-10">
                  Obțineți o ofertă personalizată pentru nevoile dumneavoastră de transport de cereale și semințe. Rapid, fiabil și la prețuri competitive.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button className="px-10 py-5 bg-gray-900 text-white font-bold hover:bg-gray-800 transition-colors duration-300 text-lg">
                    SOLICITAȚI O OFERTĂ
                  </button>
                  <button className="px-10 py-5 border-2 border-gray-900 text-gray-900 font-bold hover:bg-gray-900 hover:text-white transition-all duration-300 text-lg">
                    CONTACTAȚI-NE
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;

