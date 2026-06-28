import { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';

export default function IncomePage() {
  const context = useContext(AppContext);
  const [year, setYear] = useState<number>(2026); // ปีเริ่มต้น
  const [channel, setChannel] = useState('');
  const [amount, setAmount] = useState('');

  if (!context) return null;
  const { incomes, setIncomes } = context;

  // ดึงข้อมูลรายได้ของปีที่เลือก (ถ้าไม่มีให้คืนค่าเป็น Array ว่าง)
  const currentYearData = incomes[year] || [];

  // คำนวณยอดรวมของปีนั้นๆ
  const totalIncome = currentYearData.reduce((sum, item) => sum + item.amount, 0);

  // ฟังก์ชันเพิ่มรายได้
  const addIncome = () => {
    if (!channel || !amount) return;

    const newItem = {
      id: Date.now(),
      channel,
      amount: Number(amount),
      date: new Date().toLocaleDateString(),
      note: '',
    };

    setIncomes({
      ...incomes,
      [year]: [...currentYearData, newItem],
    });

    setChannel('');
    setAmount('');
  };

  return (
    <div className="p-6 max-w-md mx-auto bg-white min-h-screen pb-24">
      <h1 className="text-2xl font-bold mb-4">บันทึกรายได้</h1>

      {/* เลือกปี */}
      <div className="flex gap-2 mb-6">
        {[2026, 2027, 2028].map((y) => (
          <button
            key={y}
            onClick={() => setYear(y)}
            className={`px-4 py-2 rounded-lg ${year === y ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
          >
            {y}
          </button>
        ))}
      </div>

      {/* ฟอร์มกรอก */}
      <div className="bg-gray-50 p-4 rounded-xl mb-6">
        <input placeholder="ช่องทางรายได้ (เช่น TikTok)" value={channel} onChange={(e) => setChannel(e.target.value)} className="w-full p-3 mb-2 border rounded-lg" />
        <input type="number" placeholder="จำนวนเงิน" value={amount} onChange={(e) => setAmount(e.target.value)} className="w-full p-3 mb-3 border rounded-lg" />
        <button onClick={addIncome} className="w-full bg-blue-600 text-white p-3 rounded-lg font-bold">+ บันทึกรายได้</button>
      </div>

      {/* แสดงรายการ */}
      <div className="space-y-3">
        {currentYearData.map((item) => (
          <div key={item.id} className="flex justify-between p-4 border-b">
            <span className="font-medium">{item.channel}</span>
            <span className="text-green-600 font-bold">+{item.amount.toLocaleString()}</span>
          </div>
        ))}
      </div>

      {/* ยอดรวมท้ายเมนู (Fixed Bottom) */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t p-4 shadow-lg text-center">
        <p className="text-gray-500 text-sm">ยอดรวมปี {year}</p>
        <p className="text-2xl font-bold text-blue-600">{totalIncome.toLocaleString()} บาท</p>
      </div>
    </div>
  );
}