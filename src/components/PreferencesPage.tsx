import { useState } from 'react';
import { ChevronRight, Globe, GraduationCap, Mic2, Languages } from 'lucide-react';

interface PreferencesPageProps {
  onNext: () => void;
}

interface Preferences {
  nativeLanguage: string;
  englishLevel: string;
  accentFluency: string;
  targetAccent: string;
}

const languages = ['Hindi', 'English', 'Tamil', 'Bengali', 'Spanish', 'French', 'German', 'Other'];
const englishLevels = ['Beginner', 'Intermediate', 'Advanced'];
const accentFluencyLevels = ['Good', 'Better', 'Poor'];
const accents = ['British', 'American', 'Common (Neutral)'];

export function PreferencesPage({ onNext }: PreferencesPageProps) {
  const [preferences, setPreferences] = useState<Preferences>({
    nativeLanguage: '',
    englishLevel: '',
    accentFluency: '',
    targetAccent: '',
  });

  const handleNext = () => {
    // Save preferences to localStorage
    localStorage.setItem('userPreferences', JSON.stringify(preferences));
    onNext();
  };

  const isComplete = preferences.nativeLanguage && 
    preferences.englishLevel && 
    preferences.accentFluency && 
    preferences.targetAccent;

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="glass-card w-full max-w-2xl p-8 animate-slide-up">
        {/* Title */}
        <h1 className="text-3xl font-bold text-center mb-8 gradient-text">
          Select Your Preferences
        </h1>

        <div className="space-y-8">
          {/* Native Language */}
          <div className="space-y-3 animate-fade-in">
            <label className="flex items-center gap-2 text-lg font-medium text-foreground">
              <Globe className="w-5 h-5 text-primary" />
              Native Language
            </label>
            <div className="relative">
              <select
                value={preferences.nativeLanguage}
                onChange={(e) => setPreferences({ ...preferences, nativeLanguage: e.target.value })}
                className="neon-input appearance-none cursor-pointer pr-10 bg-input"
              >
                <option value="" disabled>Select your native language</option>
                {languages.map((lang) => (
                  <option key={lang} value={lang} className="bg-background text-foreground">
                    {lang}
                  </option>
                ))}
              </select>
              <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground rotate-90 pointer-events-none" />
            </div>
          </div>

          {/* English Level */}
          <div className="space-y-3 animate-fade-in animation-delay-100">
            <label className="flex items-center gap-2 text-lg font-medium text-foreground">
              <GraduationCap className="w-5 h-5 text-primary" />
              English Level
            </label>
            <div className="grid grid-cols-3 gap-3">
              {englishLevels.map((level) => (
                <button
                  key={level}
                  onClick={() => setPreferences({ ...preferences, englishLevel: level })}
                  className={`radio-option ${preferences.englishLevel === level ? 'selected' : ''}`}
                >
                  <span className="text-sm font-medium">{level}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Accent Fluency Level */}
          <div className="space-y-3 animate-fade-in animation-delay-200">
            <label className="flex items-center gap-2 text-lg font-medium text-foreground">
              <Mic2 className="w-5 h-5 text-primary" />
              Accent Fluency Level
            </label>
            <div className="grid grid-cols-3 gap-3">
              {accentFluencyLevels.map((level) => (
                <button
                  key={level}
                  onClick={() => setPreferences({ ...preferences, accentFluency: level })}
                  className={`radio-option ${preferences.accentFluency === level ? 'selected' : ''}`}
                >
                  <span className="text-sm font-medium">{level}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Target Accent */}
          <div className="space-y-3 animate-fade-in animation-delay-300">
            <label className="flex items-center gap-2 text-lg font-medium text-foreground">
              <Languages className="w-5 h-5 text-primary" />
              Which Accent Do You Want to Learn?
            </label>
            <div className="grid grid-cols-3 gap-3">
              {accents.map((accent) => (
                <button
                  key={accent}
                  onClick={() => setPreferences({ ...preferences, targetAccent: accent })}
                  className={`radio-option ${preferences.targetAccent === accent ? 'selected' : ''}`}
                >
                  <span className="text-sm font-medium">{accent}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Next Button */}
          <button
            onClick={handleNext}
            disabled={!isComplete}
            className={`neon-button w-full mt-6 flex items-center justify-center gap-2 ${
              !isComplete ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            <span>Next</span>
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
