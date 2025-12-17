import { Link } from 'react-router-dom';

const Services = () => {
  const services = [
    {
      number: "01",
      title: "Transport Cereale în Vrac",
      description: "Rețea națională de livrare pentru cereale în vrac, inclusiv grâu, porumb, orz, ovăz și orez. De la ridicări locale de la fermă până la distribuție pe tot teritoriul țării, gestionăm transporturi de toate dimensiunile cu precizie."
    },
    {
      number: "02",
      title: "Transport Semințe",
      description: "Manipulare specializată pentru toate tipurile de semințe, inclusiv semințe comerciale, de specialitate și certificate. Menținem condiții optime pentru a păstra ratele de germinare și calitatea semințelor în timpul transportului."
    },
    {
      number: "03",
      title: "Export Internațional de Cereale",
      description: "Acoperire globală pentru operațiuni de export de cereale și semințe. Gestionăm vămuirea, documentația fitosanitară și logistica internațională pentru a conecta produsele dumneavoastră cu piețele mondiale."
    },
    {
      number: "04",
      title: "Depozitare și Antrepozitare Cereale",
      description: "Facilități de depozitare cu control climatic proiectate special pentru cereale și semințe. Antrepozitare pe termen scurt și lung cu control al umidității, gestionarea dăunătorilor și urmărirea inventarului."
    },
    {
      number: "05",
      title: "Brokeraj Vamal",
      description: "Gestionare expertă a documentației vamale și conformității agricole. Navigăm reglementările internaționale, certificatele fitosanitare și standardele de calitate pentru transporturile de cereale și semințe."
    },
    {
      number: "06",
      title: "Asigurare Marfă",
      description: "Acoperire cuprinzătoare care protejează încărcătura dumneavoastră valoroasă de cereale și semințe. Liniște sufletească cu opțiuni complete de asigurare adaptate mărfurilor în vrac și cerințelor lor unice."
    }
  ];

  return (
    <section id="services" className="py-32 bg-white relative">
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20">
            <div className="flex items-end justify-between flex-wrap gap-8">
              <div>
                <div className="inline-block px-4 py-1 bg-gray-900 text-white text-sm font-medium mb-4">
                  CE FACEM
                </div>
                <h2 className="text-5xl md:text-6xl font-black text-gray-900">
                  Serviciile Noastre
                </h2>
              </div>
              <div className="w-20 h-1 bg-gradient-to-r from-green-600 to-emerald-600 mb-4"></div>
            </div>
          </div>

          <div className="space-y-0">
            {services.map((service, index) => (
              <Link
                key={index}
                to="/services"
                className="group border-t border-gray-200 last:border-b hover:bg-gray-50 transition-colors duration-300 block"
              >
                <div className="py-8 flex items-start gap-8 cursor-pointer">
                  <div className="text-6xl font-black text-gray-200 group-hover:text-green-600 transition-colors duration-300 flex-shrink-0">
                    {service.number}
                  </div>
                  <div className="flex-1 pt-2">
                    <h3 className="text-3xl font-bold text-gray-900 mb-3 group-hover:text-green-600 transition-colors duration-300">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed max-w-2xl">
                      {service.description}
                    </p>
                  </div>
                  <div className="flex-shrink-0 pt-4">
                    <div className="w-12 h-12 border-2 border-gray-300 group-hover:border-green-600 flex items-center justify-center transform group-hover:rotate-45 transition-all duration-300">
                      <svg className="w-6 h-6 text-gray-400 group-hover:text-green-600 transform group-hover:-rotate-45 transition-all duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;

