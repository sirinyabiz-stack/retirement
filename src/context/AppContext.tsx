import { createContext, useState, useEffect, ReactNode } from 'react';

// ... (เก็บ Interface เดิมไว้นะครับ)
export interface PersonalInfo { age: number; retirementAge: number; }
export interface Asset { id: number; name: string; value: number; }
export interface Income { id: number; amount: number; channel: string; date: string; note: string; }

interface AppContextType {
  personalInfo: PersonalInfo;
  setPersonalInfo: (info: PersonalInfo) => void;
  assets: Asset[];
  setAssets: (assets: Asset[]) => void;
  incomes: Record<number, Income[]>;
  setIncomes: (incomes: Record<number, Income[]>) => void;
}

export const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  // --- การอ่านข้อมูลจาก LocalStorage (ถ้ามี) ---
  const [personalInfo, setPersonalInfo] = useState<PersonalInfo>(() => {
    const saved = localStorage.getItem('personalInfo');
    return saved ? JSON.parse(saved) : { age: 25, retirementAge: 60 };
  });

  const [assets, setAssets] = useState<Asset[]>(() => {
    const saved = localStorage.getItem('assets');
    return saved ? JSON.parse(saved) : [];
  });

  const [incomes, setIncomes] = useState<Record<number, Income[]>>(() => {
    const saved = localStorage.getItem('incomes');
    return saved ? JSON.parse(saved) : { 2026: [] };
  });

  // --- การบันทึกข้อมูลลง LocalStorage ทุกครั้งที่มีการเปลี่ยนแปลง ---
  useEffect(() => {
    localStorage.setItem('personalInfo', JSON.stringify(personalInfo));
  }, [personalInfo]);

  useEffect(() => {
    localStorage.setItem('assets', JSON.stringify(assets));
  }, [assets]);

  useEffect(() => {
    localStorage.setItem('incomes', JSON.stringify(incomes));
  }, [incomes]);

  return (
    <AppContext.Provider value={{ personalInfo, setPersonalInfo, assets, setAssets, incomes, setIncomes }}>
      {children}
    </AppContext.Provider>
  );
};