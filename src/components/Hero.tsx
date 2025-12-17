import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-white pt-20">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-bl from-green-50 to-transparent"></div>
        <div className="absolute -top-40 -right-40 w-96 h-96 border-[40px] border-green-100 rounded-full"></div>
        <div className="absolute top-1/3 -left-20 w-64 h-64 border-[30px] border-emerald-100 rounded-full"></div>
      </div>

      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1 space-y-8">
              <div className="inline-block">
                <div className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-r-full">
                  <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium">Specialiști în Logistica Cerealelor și Semințelor</span>
                </div>
              </div>

              <h1 className="text-6xl md:text-7xl lg:text-8xl font-black text-gray-900 leading-none">
                Cereale Premium
                <span className="block mt-2 bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">Peste Tot În Lume</span>
                <span className="block mt-2">Fără Compromis</span>
              </h1>

              <p className="text-xl text-gray-600 max-w-xl leading-relaxed">
                Transportăm cerealele și semințele tale oriunde în lume cu siguranță maximă, livrare la timp și calitate garantată. De la fermă la piață globală, suntem partenerul tău de încredere.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link to="/contact" className="group relative px-8 py-4 bg-gray-900 text-white font-semibold overflow-hidden inline-block text-center">
                  <span className="relative z-10">Începe Acum</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-green-600 to-emerald-600 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>
                </Link>
                <Link to="/services" className="px-8 py-4 border-2 border-gray-900 text-gray-900 font-semibold hover:bg-gray-900 hover:text-white transition-all duration-300 inline-block text-center">
                  Află Mai Mult
                </Link>
              </div>
            </div>

            <div className="flex-1 relative">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-green-600 to-emerald-600 rounded-3xl transform rotate-6"></div>
                <div className="relative bg-white rounded-3xl p-8 shadow-2xl transform -rotate-3 hover:rotate-0 transition-transform duration-500">
                  <div className="space-y-6">
                    <div className="flex items-center justify-between pb-4 border-b-2 border-gray-100">
                      <div>
                        <div className="text-5xl font-black text-gray-900">1000+</div>
                        <div className="text-sm text-gray-600 mt-1">Livrări Lunare</div>
                      </div>
                      <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center transform rotate-12">
                        <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                        </svg>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pb-4 border-b-2 border-gray-100">
                      <div>
                        <div className="text-5xl font-black text-gray-900">24/7</div>
                        <div className="text-sm text-gray-600 mt-1">Mereu Disponibili</div>
                      </div>
                      <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center transform -rotate-12">
                        <svg className="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-5xl font-black text-gray-900">99%</div>
                        <div className="text-sm text-gray-600 mt-1">Livrări La Timp</div>
                      </div>
                      <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center transform rotate-6">
                        <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

