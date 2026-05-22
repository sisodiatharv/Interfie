import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Check,
  Briefcase,
  Code,
  Trophy,
  Crown,
  Globe,
  Building,
  MapPin,
  ChevronLeft,
  ChevronRight,
  Search,
} from 'lucide-react';
import Button from '../components/ui/Button';
import FileUpload from '../components/shared/FileUpload';
import { LogoFull } from '../components/shared/Logo';
import { allSkills, allLocations, allRoles } from '../utils/mockData';

const TOTAL_STEPS = 7;

const experienceLevels = [
  { id: 'entry', title: 'Entry Level', description: '0–2 years of experience', icon: Briefcase },
  { id: 'mid', title: 'Mid Level', description: '3–5 years of experience', icon: Code },
  { id: 'senior', title: 'Senior', description: '6–10 years of experience', icon: Trophy },
  { id: 'lead', title: 'Lead / Manager', description: '10+ years of experience', icon: Crown },
];

const workStyles = [
  { id: 'remote', title: 'Remote', description: 'Work from anywhere in the world', icon: Globe },
  { id: 'hybrid', title: 'Hybrid', description: 'Split time between office & home', icon: Building },
  { id: 'onsite', title: 'Onsite', description: 'Work full-time at the office', icon: MapPin },
];

const slideVariants = {
  enter: (direction: number) => ({ x: direction > 0 ? 300 : -300, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (direction: number) => ({ x: direction > 0 ? -300 : 300, opacity: 0 }),
};

export default function Onboarding() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [direction, setDirection] = useState(1);

  // Step 2
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  // Step 3
  const [selectedLevel, setSelectedLevel] = useState('');
  // Step 4
  const [roleSearch, setRoleSearch] = useState('');
  const [selectedRoles, setSelectedRoles] = useState<string[]>([]);
  // Step 5
  const [selectedLocations, setSelectedLocations] = useState<string[]>([]);
  // Step 6
  const [salaryMin, setSalaryMin] = useState('');
  const [salaryMax, setSalaryMax] = useState('');
  const [currency, setCurrency] = useState<'USD' | 'INR'>('USD');

  // Automatically switch currency if an Indian location is selected
  useEffect(() => {
    const hasIndia = selectedLocations.some((loc) => loc.toLowerCase().includes('india'));
    setCurrency(hasIndia ? 'INR' : 'USD');
  }, [selectedLocations]);

  // Step 7
  const [workPreference, setWorkPreference] = useState('');

  const goNext = () => {
    if (currentStep < TOTAL_STEPS) {
      setDirection(1);
      setCurrentStep((s) => s + 1);
    } else {
      navigate('/dashboard');
    }
  };

  const goBack = () => {
    if (currentStep > 1) {
      setDirection(-1);
      setCurrentStep((s) => s - 1);
    }
  };

  const toggleItem = (
    item: string,
    list: string[],
    setList: React.Dispatch<React.SetStateAction<string[]>>,
  ) => {
    setList(list.includes(item) ? list.filter((i) => i !== item) : [...list, item]);
  };

  const filteredRoles = allRoles.filter((r) =>
    r.toLowerCase().includes(roleSearch.toLowerCase()),
  );

  /* ─── Step renderers ─── */

  const renderStep1 = () => (
    <div className="flex flex-col items-center gap-6 text-center">
      <h2 className="text-2xl font-bold text-gray-900">Let's start with your resume</h2>
      <p className="text-gray-500 max-w-md">
        Upload your resume and we'll extract your skills and experience
      </p>
      <div className="w-full max-w-lg">
        <FileUpload />
      </div>
      <button onClick={goNext} className="text-sm text-gray-400 hover:text-gray-600 underline">
        Skip this step
      </button>
    </div>
  );

  const renderStep2 = () => (
    <div className="flex flex-col items-center gap-6 text-center">
      <h2 className="text-2xl font-bold text-gray-900">What are your key skills?</h2>
      <div className="flex flex-wrap justify-center gap-2 max-w-2xl">
        {allSkills.map((skill) => {
          const active = selectedSkills.includes(skill);
          return (
            <button
              key={skill}
              onClick={() => toggleItem(skill, selectedSkills, setSelectedSkills)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                active
                  ? 'bg-blue-500 text-white shadow-sm'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {skill}
            </button>
          );
        })}
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="flex flex-col items-center gap-6 text-center">
      <h2 className="text-2xl font-bold text-gray-900">Your experience level</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-xl">
        {experienceLevels.map(({ id, title, description, icon: Icon }) => {
          const active = selectedLevel === id;
          return (
            <button
              key={id}
              onClick={() => setSelectedLevel(id)}
              className={`flex items-start gap-4 p-5 rounded-xl border-2 text-left transition-all ${
                active
                  ? 'border-blue-500 bg-blue-50 shadow-sm'
                  : 'border-gray-200 hover:border-gray-300 bg-white'
              }`}
            >
              <div
                className={`shrink-0 p-2 rounded-lg ${
                  active ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-500'
                }`}
              >
                <Icon size={20} />
              </div>
              <div>
                <p className="font-semibold text-gray-900">{title}</p>
                <p className="text-sm text-gray-500">{description}</p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );

  const renderStep4 = () => (
    <div className="flex flex-col items-center gap-6 text-center">
      <h2 className="text-2xl font-bold text-gray-900">What roles interest you?</h2>
      <div className="relative w-full max-w-md">
        <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Search roles…"
          value={roleSearch}
          onChange={(e) => setRoleSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
        />
      </div>
      <div className="flex flex-wrap justify-center gap-2 max-w-2xl">
        {filteredRoles.map((role) => {
          const active = selectedRoles.includes(role);
          return (
            <button
              key={role}
              onClick={() => toggleItem(role, selectedRoles, setSelectedRoles)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                active
                  ? 'bg-blue-500 text-white shadow-sm'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {role}
            </button>
          );
        })}
      </div>
    </div>
  );

  const renderStep5 = () => (
    <div className="flex flex-col items-center gap-6 text-center">
      <h2 className="text-2xl font-bold text-gray-900">Where do you want to work?</h2>
      <div className="flex flex-wrap justify-center gap-2 max-w-2xl">
        {allLocations.map((loc) => {
          const active = selectedLocations.includes(loc);
          return (
            <button
              key={loc}
              onClick={() => toggleItem(loc, selectedLocations, setSelectedLocations)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                active
                  ? 'bg-blue-500 text-white shadow-sm'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {loc}
            </button>
          );
        })}
      </div>
    </div>
  );

  const renderStep6 = () => (
    <div className="flex flex-col items-center gap-6 text-center">
      <h2 className="text-2xl font-bold text-gray-900">Salary expectations</h2>
      <p className="text-gray-500 text-sm -mt-3">
        Specify your expected annual compensation range
      </p>

      {/* Premium Currency Switcher */}
      <div className="bg-gray-100 p-1 rounded-xl flex gap-1 shadow-inner">
        <button
          type="button"
          onClick={() => setCurrency('USD')}
          className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
            currency === 'USD'
              ? 'bg-white text-gray-900 shadow-sm'
              : 'text-gray-500 hover:text-gray-800'
          }`}
        >
          USD ($)
        </button>
        <button
          type="button"
          onClick={() => setCurrency('INR')}
          className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
            currency === 'INR'
              ? 'bg-white text-gray-900 shadow-sm'
              : 'text-gray-500 hover:text-gray-800'
          }`}
        >
          INR (₹)
        </button>
      </div>

      <div className="flex gap-4 w-full max-w-md mt-2">
        <div className="flex-1">
          <label className="block text-sm font-semibold text-gray-700 mb-2 text-left">
            Minimum {currency === 'USD' ? '($)' : '(₹)'}
          </label>
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-sm font-medium">
              {currency === 'USD' ? '$' : '₹'}
            </span>
            <input
              type="number"
              placeholder={currency === 'USD' ? 'e.g. 80000' : 'e.g. 1200000'}
              value={salaryMin}
              onChange={(e) => setSalaryMin(e.target.value)}
              className="w-full pl-8 pr-4 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-sm transition-all"
            />
          </div>
          {currency === 'INR' && salaryMin && (
            <span className="block text-left text-xs text-gray-400 mt-1.5 font-medium">
              ≈ {(Number(salaryMin) / 100000).toFixed(1)} Lakhs per annum
            </span>
          )}
        </div>
        <div className="flex-1">
          <label className="block text-sm font-semibold text-gray-700 mb-2 text-left">
            Maximum {currency === 'USD' ? '($)' : '(₹)'}
          </label>
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-sm font-medium">
              {currency === 'USD' ? '$' : '₹'}
            </span>
            <input
              type="number"
              placeholder={currency === 'USD' ? 'e.g. 120000' : 'e.g. 2400000'}
              value={salaryMax}
              onChange={(e) => setSalaryMax(e.target.value)}
              className="w-full pl-8 pr-4 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-sm transition-all"
            />
          </div>
          {currency === 'INR' && salaryMax && (
            <span className="block text-left text-xs text-gray-400 mt-1.5 font-medium">
              ≈ {(Number(salaryMax) / 100000).toFixed(1)} Lakhs per annum
            </span>
          )}
        </div>
      </div>
    </div>
  );

  const renderStep7 = () => (
    <div className="flex flex-col items-center gap-6 text-center">
      <h2 className="text-2xl font-bold text-gray-900">Work style preference</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-2xl">
        {workStyles.map(({ id, title, description, icon: Icon }) => {
          const active = workPreference === id;
          return (
            <button
              key={id}
              onClick={() => setWorkPreference(id)}
              className={`flex flex-col items-center gap-3 p-6 rounded-xl border-2 transition-all ${
                active
                  ? 'border-blue-500 bg-blue-50 shadow-sm'
                  : 'border-gray-200 hover:border-gray-300 bg-white'
              }`}
            >
              <div
                className={`p-3 rounded-full ${
                  active ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-500'
                }`}
              >
                <Icon size={24} />
              </div>
              <p className="font-semibold text-gray-900">{title}</p>
              <p className="text-sm text-gray-500">{description}</p>
            </button>
          );
        })}
      </div>
    </div>
  );

  const steps = [renderStep1, renderStep2, renderStep3, renderStep4, renderStep5, renderStep6, renderStep7];

  /* ─── Progress bar ─── */

  const renderProgress = () => (
    <div className="flex items-center justify-center gap-2 w-full max-w-md mx-auto">
      {Array.from({ length: TOTAL_STEPS }, (_, i) => {
        const step = i + 1;
        const isCompleted = step < currentStep;
        const isCurrent = step === currentStep;
        return (
          <div key={step} className="flex items-center gap-2">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold transition-colors ${
                isCompleted
                  ? 'bg-blue-500 text-white'
                  : isCurrent
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-200 text-gray-500'
              }`}
            >
              {isCompleted ? <Check size={14} /> : step}
            </div>
            {step < TOTAL_STEPS && (
              <div
                className={`h-0.5 w-6 sm:w-10 transition-colors ${
                  step < currentStep ? 'bg-blue-500' : 'bg-gray-200'
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );

  /* ─── Main render ─── */

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white flex flex-col">
      {/* Header */}
      <header className="pt-8 pb-4 flex flex-col items-center gap-6 px-4">
        <LogoFull />
        {renderProgress()}
      </header>

      {/* Step content */}
      <main className="flex-1 flex items-center justify-center px-4 py-8 overflow-hidden">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentStep}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3, ease: 'easeInOut' as const }}
            className="w-full max-w-3xl"
          >
            {steps[currentStep - 1]()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer nav */}
      <footer className="pb-8 pt-4 flex items-center justify-center gap-4 px-4">
        {currentStep > 1 && (
          <Button onClick={goBack} variant="secondary" className="gap-1.5">
            <ChevronLeft size={16} />
            Back
          </Button>
        )}
        <Button onClick={goNext} className="gap-1.5">
          {currentStep === TOTAL_STEPS ? 'Complete Setup' : 'Continue'}
          {currentStep < TOTAL_STEPS && <ChevronRight size={16} />}
        </Button>
      </footer>
    </div>
  );
}
