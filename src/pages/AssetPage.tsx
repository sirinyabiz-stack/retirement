import { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';

export default function AssetPage() {
  const context = useContext(AppContext);
  const [name, setName] = useState('');
  const [value, setValue] = useState('');

  if (!context) return null;
  const { assets, setAssets } = context;

  // ฟังก์ชันเพิ่มสินทรัพย์
  const addAsset = () => {
    if (!name || !value) return; // กันค่าว่าง
    const newAsset = {
      id: Date.now(), // ใช้เวลาเป็น ID เพื่อให้ไม่ซ้ำกัน
      name: name,
      value: Number(value),
    };
    setAssets([...assets, newAsset]);
    setName('');
    setValue('');
  };

  // ฟังก์ชันลบสินทรัพย์
  const deleteAsset = (id: number) => {
    setAssets(assets.filter((item) => item.id !== id));
  };

  return (
    <div className="p-6 max-w-md mx-auto bg-white min-h-screen">
      <h1 className="text-2xl font-bold mb-6">สินทรัพย์ของฉัน</h1>

      {/* ส่วนฟอร์มเพิ่มข้อมูล */}
      <div className="bg-gray-50 p-4 rounded-xl mb-6 border border-gray-100">
        <input
          placeholder="ชื่อสินทรัพย์ (เช่น เงินสด, ทอง)"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-3 mb-2 border rounded-lg"
        />
        <input
          type="number"
          placeholder="มูลค่า (บาท)"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="w-full p-3 mb-3 border rounded-lg"
        />
        <button
          onClick={addAsset}
          className="w-full bg-green-600 text-white p-3 rounded-lg font-bold"
        >
          + เพิ่มสินทรัพย์
        </button>
      </div>

      {/* รายการสินทรัพย์ */}
      <div className="space-y-3">
        {assets.map((item) => (
          <div key={item.id} className="flex justify-between items-center bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
            <div>
              <p className="font-semibold text-gray-800">{item.name}</p>
              <p className="text-gray-500 text-sm">{item.value.toLocaleString()} บาท</p>
            </div>
            {/* ปุ่มลบ */}
            <button
              onClick={() => deleteAsset(item.id)}
              className="bg-red-50 text-red-600 px-4 py-2 rounded-lg font-medium"
            >
              ลบ
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}