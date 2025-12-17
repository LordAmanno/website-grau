import { useState } from 'react';

const Calculator = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    cargoType: 'wheat',
    weight: '',
    distance: '',
    covered: false,
    urgent: false
  });
  const [estimate, setEstimate] = useState<number | null>(null);

  const calculateCost = () => {
    const weight = parseFloat(formData.weight) || 0;
    const distance = parseFloat(formData.distance) || 0;

    let baseCost = distance * 2.5;
    let weightCost = weight * 0.8;

    let total = baseCost + weightCost;

    if (formData.cargoType === 'specialty-seeds') total *= 1.3;
    if (formData.cargoType === 'organic-grains') total *= 1.2;
    if (formData.covered) total *= 1.15;
    if (formData.urgent) total *= 1.5;

    setEstimate(Math.round(total));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    calculateCost();
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 right-8 z-50 group"
      >
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-green-600 to-emerald-600 rounded-full blur-lg opacity-75 group-hover:opacity-100 transition-opacity"></div>
          <div className="relative bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-4 rounded-full font-bold shadow-2xl flex items-center gap-3 hover:scale-105 transition-transform">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
            <span>Calculează Costul</span>
          </div>
        </div>
      </button>

      {isOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="sticky top-0 bg-gradient-to-r from-green-600 to-emerald-600 text-white p-6 rounded-t-2xl flex justify-between items-center">
              <div>
                <h3 className="text-2xl font-bold">Calculator Cost Transport</h3>
                <p className="text-green-100 text-sm mt-1">Obțineți o estimare instantanee pentru transportul dumneavoastră</p>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Tip Marfă</label>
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

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Greutate (tone)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={formData.weight}
                    onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                    placeholder="ex., 5.5"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-green-600 focus:outline-none transition-colors"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Distanță (km)</label>
                  <input
                    type="number"
                    value={formData.distance}
                    onChange={(e) => setFormData({ ...formData, distance: e.target.value })}
                    placeholder="ex., 250"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-green-600 focus:outline-none transition-colors"
                    required
                  />
                </div>
              </div>

              <div className="space-y-3">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={formData.covered}
                    onChange={(e) => setFormData({ ...formData, covered: e.target.checked })}
                    className="w-5 h-5 text-green-600 border-2 border-gray-300 rounded focus:ring-2 focus:ring-green-600"
                  />
                  <span className="text-gray-900 font-medium group-hover:text-green-600 transition-colors">
                    Transport Acoperit/Închis Necesar
                  </span>
                </label>

                <label className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={formData.urgent}
                    onChange={(e) => setFormData({ ...formData, urgent: e.target.checked })}
                    className="w-5 h-5 text-green-600 border-2 border-gray-300 rounded focus:ring-2 focus:ring-green-600"
                  />
                  <span className="text-gray-900 font-medium group-hover:text-green-600 transition-colors">
                    Livrare Urgentă (24-48 ore)
                  </span>
                </label>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white py-4 rounded-lg font-bold text-lg hover:shadow-xl hover:shadow-green-500/30 transition-all duration-300 transform hover:scale-105"
              >
                Calculează Estimarea
              </button>

              {estimate !== null && (
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200 rounded-xl p-6 text-center">
                  <div className="text-sm text-gray-600 mb-2">Cost Estimat</div>
                  <div className="text-5xl font-black text-gray-900 mb-2">{estimate} RON</div>
                  <div className="text-sm text-gray-600">
                    Aceasta este o estimare aproximativă. Prețul final poate varia în funcție de cerințele specifice.
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="mt-4 px-6 py-2 bg-gray-900 text-white rounded-lg font-semibold hover:bg-gray-800 transition-colors"
                  >
                    Solicitați Ofertă Oficială
                  </button>
                </div>
              )}
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default Calculator;

