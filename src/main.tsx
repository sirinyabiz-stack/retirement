import { AppProvider } from './context/AppContext';
import App from './App';

// ห่อหุ้ม App ด้วย Provider แบบนี้ครับ
export default function Root() {
  return (
    <AppProvider>
      <App />
    </AppProvider>
  );
}