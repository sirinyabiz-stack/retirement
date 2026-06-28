import { useContext } from 'react';
import { AppContext } from '../context/AppContext';

export default function Dashboard() {
  const context = useContext(AppContext);

  // ป้องกัน Error หากลืมใส่ Provider (ดีต่อใจสำหรับ TypeScript)
  if (!context) return <div>Loading...</div>;

  const { personalInfo, setPersonalInfo } = context;

  // คำนวณปีที่เหลือ (ใช้ Math.max เพื่อไม่ให้ติดลบ)
  const remainingYears = Math.max(0, personalInfo.retirementAge - personalInfo.age);

  return (
    <div className="p-6 max-w-md mx-auto bg-white min-h-screen">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">ตั้งค่าเป้าหมายชีวิต</h1>
      
      {/* ส่วนกรอกอายุ */}
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            อายุปัจจุบัน (ปี)
          </label>
          <input
            type="number"
            value={personalInfo.age}
            onChange={(e) => setPersonalInfo({...personalInfo, age: Number(e.target.value)})}
            className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-400 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            อายุที่ต้องการเกษียณ
          </label>
          <input
            type="number"
            value={personalInfo.retirementAge}
            onChange={(e) => setPersonalInfo({...personalInfo, retirementAge: Number(e.target.value)})}
            className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-400 outline-none"
          />
        </div>
      </div>

      {/* ส่วนแสดงผลสรุป */}
      <div className="mt-8 bg-blue-600 p-6 rounded-2xl text-white shadow-lg">
        <p className="text-blue-100 font-medium">เหลือเวลาสร้างตัวอีก</p>
        <div className="flex items-baseline gap-2 mt-1">
          <span className="text-5xl font-bold">{remainingYears}</span>
          <span className="text-xl">ปี</span>
        </div>
      </div>
    </div>
  );
}