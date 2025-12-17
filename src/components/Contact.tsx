import { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    cargoType: 'wheat',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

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
                <span className="text-sm font-medium">Contactează-ne</span>
              </div>
            </div>

            <h1 className="text-6xl md:text-7xl font-black mb-6">
              Hai Să Transportăm
              <span className="block mt-2 bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                Cerealele Tale
              </span>
            </h1>

            <p className="text-xl text-gray-300 max-w-2xl leading-relaxed">
              Gata să discutăm nevoile tale de transport? Echipa noastră este disponibilă 24/7 pentru a oferi oferte și a răspunde la întrebările tale.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <div className="sticky top-8">
                <h2 className="text-4xl font-black text-gray-900 mb-8">Informații de Contact</h2>

                <div className="space-y-8 mb-12">
                  <div className="flex gap-6 group">
                    <div className="w-16 h-16 bg-gradient-to-br from-green-600 to-emerald-600 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">Telefon</h3>
                      <p className="text-gray-600 text-lg">+40 123 456 789</p>
                      <p className="text-sm text-gray-500 mt-1">Linie de Urgență 24/7</p>
                    </div>
                  </div>

                  <div className="flex gap-6 group">
                    <div className="w-16 h-16 bg-gradient-to-br from-green-600 to-emerald-600 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">Email</h3>
                      <p className="text-gray-600 text-lg">contact@agrotransport.ro</p>
                      <p className="text-sm text-gray-500 mt-1">Răspundem în 2 ore</p>
                    </div>
                  </div>

                  <div className="flex gap-6 group">
                    <div className="w-16 h-16 bg-gradient-to-br from-green-600 to-emerald-600 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">Birou</h3>
                      <p className="text-gray-600 text-lg">Str. Transportului Nr. 123</p>
                      <p className="text-gray-600 text-lg">București, România</p>
                    </div>
                  </div>

                  <div className="flex gap-6 group">
                    <div className="w-16 h-16 bg-gradient-to-br from-green-600 to-emerald-600 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">Program de Lucru</h3>
                      <p className="text-gray-600">Luni - Vineri: 07:00 - 19:00</p>
                      <p className="text-gray-600">Sâmbătă: 08:00 - 16:00</p>
                      <p className="text-gray-600">Duminică: Doar Urgențe</p>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-100 rounded-2xl p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Contact de Urgență</h3>
                  <p className="text-gray-600 mb-4">Pentru transporturi urgente sau livrări cu termen limită:</p>
                  <a href="tel:+40123456799" className="inline-block bg-gradient-to-r from-red-600 to-red-700 text-white px-6 py-3 rounded-lg font-bold hover:shadow-xl transition-all">
                    +40 123 456 799
                  </a>
                </div>
              </div>
            </div>

            <div>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h2 className="text-4xl font-black text-gray-900 mb-2">Solicită o Ofertă</h2>
                  <p className="text-gray-600 mb-8">Completează formularul de mai jos și te vom contacta în 2 ore.</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-gray-900 mb-2">Nume Complet *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-green-600 focus:outline-none transition-colors"
                      placeholder="Ion Popescu"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-900 mb-2">Email *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-green-600 focus:outline-none transition-colors"
                      placeholder="ion@exemplu.ro"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-gray-900 mb-2">Telefon</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-green-600 focus:outline-none transition-colors"
                      placeholder="+40 123 456 789"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-900 mb-2">Companie</label>
                    <input
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-green-600 focus:outline-none transition-colors"
                      placeholder="Numele Companiei Tale"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-900 mb-2">Tip Marfă</label>
                  <select
                    value={formData.cargoType}
                    onChange={(e) => setFormData({ ...formData, cargoType: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-green-600 focus:outline-none transition-colors"
                  >
                    <option value="wheat">Grâu</option>
                    <option value="corn">Porumb</option>
                    <option value="barley">Orz</option>
                    <option value="oats">Ovăz</option>
                    <option value="rice">Orez</option>
                    <option value="soybeans">Soia</option>
                    <option value="sunflower-seeds">Semințe de Floarea Soarelui</option>
                    <option value="specialty-seeds">Semințe de Specialitate</option>
                    <option value="organic-grains">Cereale Organice</option>
                    <option value="pulses">Leguminoase (Linte, Mazăre, Fasole)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-900 mb-2">Mesaj *</label>
                  <textarea
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={6}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-green-600 focus:outline-none transition-colors resize-none"
                    placeholder="Spune-ne despre nevoile tale de transport, inclusiv locația de ridicare, destinația, cantitatea și termenul..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white py-4 rounded-lg font-bold text-lg hover:shadow-xl hover:shadow-green-500/30 transition-all duration-300 transform hover:scale-105"
                >
                  Trimite Cererea
                </button>

                <p className="text-sm text-gray-500 text-center">
                  Prin trimiterea acestui formular, ești de acord cu politica noastră de confidențialitate și termenii de serviciu.
                </p>
              </form>

              <div className="mt-12">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Locația Noastră</h3>
                <div className="bg-gray-200 rounded-2xl overflow-hidden h-96 relative group">
                  <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-green-600/10 to-emerald-600/10">
                    <div className="text-center">
                      <svg className="w-16 h-16 text-green-600 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <p className="text-gray-600 font-semibold text-lg">Integrare Hartă</p>
                      <p className="text-gray-500 text-sm mt-2">Str. Transportului Nr. 123, București, România</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
