import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Thermometer, 
  Droplets, 
  ShieldCheck, 
  Zap, 
  LogOut, 
  Languages, 
  User, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  Activity,
  Box
} from 'lucide-react';
import { Language, Garment, WardrobeState } from './types';
import { TRANSLATIONS, INITIAL_GARMENTS } from './constants';

// --- Components ---

const Login = ({ onLogin, lang }: { onLogin: () => void, lang: Language }) => {
  const [account, setAccount] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const t = TRANSLATIONS[lang];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (account === '11111' && password === '123456') {
      onLogin();
    } else {
      setError(t.loginError);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F5F5F7] p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="apple-card w-full max-w-md p-8"
      >
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-[#0071E3] rounded-2xl flex items-center justify-center mb-4 shadow-lg">
            <ShieldCheck className="text-white w-10 h-10" />
          </div>
          <h1 className="text-2xl font-semibold text-[#1D1D1F]">{t.loginTitle}</h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-[#86868B] mb-2">{t.accountLabel}</label>
            <input 
              type="text" 
              value={account}
              onChange={(e) => setAccount(e.target.value)}
              className="w-full px-4 py-3 bg-[#F5F5F7] border-none rounded-xl focus:ring-2 focus:ring-[#0071E3] outline-none transition-all"
              placeholder="11111"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#86868B] mb-2">{t.passwordLabel}</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 bg-[#F5F5F7] border-none rounded-xl focus:ring-2 focus:ring-[#0071E3] outline-none transition-all"
              placeholder="••••••"
            />
          </div>
          {error && (
            <motion.p 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              className="text-red-500 text-sm text-center"
            >
              {error}
            </motion.p>
          )}
          <button type="submit" className="w-full apple-button apple-button-primary">
            {t.loginButton}
          </button>
        </form>
      </motion.div>
    </div>
  );
};

const Dashboard = ({ lang, onLogout }: { lang: Language, onLogout: () => void }) => {
  const t = TRANSLATIONS[lang];
  const [wardrobe, setWardrobe] = useState<WardrobeState>({
    temperature: 21.5,
    humidity: 52,
    isAutoAdjusting: false,
    isDisinfecting: false,
  });
  const [garments, setGarments] = useState<Garment[]>(INITIAL_GARMENTS);

  // Simulation logic
  useEffect(() => {
    const interval = setInterval(() => {
      setWardrobe(prev => {
        let newTemp = prev.temperature;
        let newHumidity = prev.humidity;

        if (prev.isAutoAdjusting) {
          // Move towards target: 20C, 45%
          newTemp += (20 - newTemp) * 0.1;
          newHumidity += (45 - newHumidity) * 0.1;
        } else {
          // Fluctuating: 18-25, 40-60
          newTemp += (Math.random() - 0.5) * 0.4;
          if (newTemp < 18) newTemp = 18;
          if (newTemp > 25) newTemp = 25;

          newHumidity += (Math.random() - 0.5) * 1;
          if (newHumidity < 40) newHumidity = 40;
          if (newHumidity > 60) newHumidity = 60;
        }

        return {
          ...prev,
          temperature: Number(newTemp.toFixed(1)),
          humidity: Number(newHumidity.toFixed(1)),
        };
      });

      // Disinfection progress
      setGarments(prev => prev.map(g => {
        if (wardrobe.isDisinfecting && g.inWardrobe && g.disinfectionProgress < 100) {
          const newProgress = Math.min(100, g.disinfectionProgress + Math.random() * 5);
          return {
            ...g,
            disinfectionProgress: Number(newProgress.toFixed(1)),
            disinfected: newProgress === 100
          };
        }
        return g;
      }));
    }, 1000);

    return () => clearInterval(interval);
  }, [wardrobe.isAutoAdjusting, wardrobe.isDisinfecting]);

  return (
    <div className="min-h-screen bg-[#F5F5F7] pb-20">
      {/* Nav */}
      <nav className="glass-nav px-6 py-4 mb-8">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#0071E3] rounded-xl flex items-center justify-center shadow-sm">
              <Box className="text-white w-6 h-6" />
            </div>
            <h1 className="text-xl font-semibold hidden sm:block">{t.dashboardTitle}</h1>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={onLogout}
              className="apple-button apple-button-secondary flex items-center gap-2 py-2 px-4"
            >
              <LogOut size={18} />
              <span className="hidden sm:inline">{t.logout}</span>
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 space-y-8">
        {/* Top Stats & Controls */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Temperature */}
          <motion.div whileHover={{ y: -5 }} className="apple-card p-6 flex flex-col justify-between">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-orange-50 rounded-2xl">
                <Thermometer className="text-orange-500" />
              </div>
              <Activity className="text-[#86868B] w-4 h-4" />
            </div>
            <div>
              <p className="text-sm font-medium text-[#86868B]">{t.tempLabel}</p>
              <h2 className="text-4xl font-bold mt-1">{wardrobe.temperature}°C</h2>
            </div>
          </motion.div>

          {/* Humidity */}
          <motion.div whileHover={{ y: -5 }} className="apple-card p-6 flex flex-col justify-between">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-blue-50 rounded-2xl">
                <Droplets className="text-blue-500" />
              </div>
              <Activity className="text-[#86868B] w-4 h-4" />
            </div>
            <div>
              <p className="text-sm font-medium text-[#86868B]">{t.humidityLabel}</p>
              <h2 className="text-4xl font-bold mt-1">{wardrobe.humidity}%</h2>
            </div>
          </motion.div>

          {/* Auto Adjust Toggle */}
          <motion.div whileHover={{ y: -5 }} className="apple-card p-6">
            <div className="flex justify-between items-center mb-6">
              <div className="p-3 bg-green-50 rounded-2xl">
                <Zap className="text-green-500" />
              </div>
              <div 
                onClick={() => setWardrobe(p => ({ ...p, isAutoAdjusting: !p.isAutoAdjusting }))}
                className={`w-14 h-8 rounded-full p-1 cursor-pointer transition-colors duration-300 ${wardrobe.isAutoAdjusting ? 'bg-[#34C759]' : 'bg-[#D2D2D7]'}`}
              >
                <motion.div 
                  animate={{ x: wardrobe.isAutoAdjusting ? 24 : 0 }}
                  className="w-6 h-6 bg-white rounded-full shadow-sm"
                />
              </div>
            </div>
            <p className="text-sm font-medium text-[#86868B]">{t.autoAdjustLabel}</p>
            <h3 className="text-xl font-semibold mt-1">{wardrobe.isAutoAdjusting ? t.on : t.off}</h3>
          </motion.div>

          {/* Disinfection Toggle */}
          <motion.div whileHover={{ y: -5 }} className="apple-card p-6">
            <div className="flex justify-between items-center mb-6">
              <div className="p-3 bg-purple-50 rounded-2xl">
                <ShieldCheck className="text-purple-500" />
              </div>
              <div 
                onClick={() => setWardrobe(p => ({ ...p, isDisinfecting: !p.isDisinfecting }))}
                className={`w-14 h-8 rounded-full p-1 cursor-pointer transition-colors duration-300 ${wardrobe.isDisinfecting ? 'bg-[#AF52DE]' : 'bg-[#D2D2D7]'}`}
              >
                <motion.div 
                  animate={{ x: wardrobe.isDisinfecting ? 24 : 0 }}
                  className="w-6 h-6 bg-white rounded-full shadow-sm"
                />
              </div>
            </div>
            <p className="text-sm font-medium text-[#86868B]">{t.disinfectionLabel}</p>
            <h3 className="text-xl font-semibold mt-1">{wardrobe.isDisinfecting ? t.on : t.off}</h3>
          </motion.div>
        </div>

        {/* Garments List */}
        <div className="apple-card overflow-hidden">
          <div className="p-6 border-b border-[#D2D2D7]/30 flex justify-between items-center">
            <h2 className="text-xl font-semibold">{t.clothesStatusTitle}</h2>
            <div className="flex gap-2">
              <span className="px-3 py-1 bg-blue-50 text-blue-600 text-xs font-medium rounded-full">{t.labScenario}</span>
              <span className="px-3 py-1 bg-green-50 text-green-600 text-xs font-medium rounded-full">{t.stadiumScenario}</span>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F5F5F7]/50 text-[#86868B] text-xs uppercase tracking-wider">
                  <th className="px-6 py-4 font-semibold">{t.garmentId}</th>
                  <th className="px-6 py-4 font-semibold">{t.status}</th>
                  <th className="px-6 py-4 font-semibold">{t.disinfected}</th>
                  <th className="px-6 py-4 font-semibold">{t.progress}</th>
                  <th className="px-6 py-4 font-semibold">{t.checkoutInfo}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D2D2D7]/30">
                {garments.map((g) => (
                  <motion.tr 
                    key={g.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="hover:bg-[#F5F5F7]/30 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <span className="font-mono font-medium text-[#1D1D1F]">#{String(g.id).padStart(2, '0')}</span>
                    </td>
                    <td className="px-6 py-4">
                      {g.inWardrobe ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-green-100 text-green-700 text-xs font-medium">
                          <CheckCircle2 size={12} />
                          {t.inWardrobe}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gray-100 text-gray-600 text-xs font-medium">
                          <AlertCircle size={12} />
                          {t.outWardrobe}
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      {g.disinfected ? (
                        <span className="text-green-600 flex items-center gap-1 text-sm">
                          <ShieldCheck size={16} />
                          {t.disinfected}
                        </span>
                      ) : (
                        <span className="text-[#86868B] flex items-center gap-1 text-sm">
                          <Activity size={16} className={wardrobe.isDisinfecting && g.inWardrobe ? 'animate-pulse text-purple-500' : ''} />
                          {wardrobe.isDisinfecting && g.inWardrobe ? t.disinfecting : t.off}
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div className="w-full max-w-[120px]">
                        <div className="flex justify-between text-[10px] text-[#86868B] mb-1">
                          <span>{g.disinfectionProgress}%</span>
                        </div>
                        <div className="h-1.5 w-full bg-[#E8E8ED] rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${g.disinfectionProgress}%` }}
                            className={`h-full rounded-full ${g.disinfected ? 'bg-green-500' : 'bg-[#0071E3]'}`}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      {!g.inWardrobe && g.lastUser ? (
                        <div className="text-xs space-y-1">
                          <div className="flex items-center gap-1.5 text-[#1D1D1F]">
                            <User size={12} className="text-[#86868B]" />
                            <span>{g.lastUser}</span>
                          </div>
                          <div className="flex items-center gap-1.5 text-[#86868B]">
                            <Clock size={12} />
                            <span>{g.lastCheckoutTime}</span>
                          </div>
                        </div>
                      ) : (
                        <span className="text-[#D2D2D7]">—</span>
                      )}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [lang, setLang] = useState<Language>('zh');

  const toggleLang = () => setLang(prev => prev === 'zh' ? 'en' : 'zh');

  return (
    <div className="min-h-screen font-sans">
      {/* Floating Lang Switcher */}
      <button 
        onClick={toggleLang}
        className="fixed bottom-6 right-6 z-[100] w-12 h-12 bg-white rounded-full shadow-xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all border border-[#D2D2D7]/30"
      >
        <Languages className="text-[#1D1D1F] w-5 h-5" />
      </button>

      <AnimatePresence mode="wait">
        {!isLoggedIn ? (
          <motion.div
            key="login"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <Login lang={lang} onLogin={() => setIsLoggedIn(true)} />
          </motion.div>
        ) : (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <Dashboard lang={lang} onLogout={() => setIsLoggedIn(false)} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
