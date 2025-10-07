// App.js
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { DataProvider} from "./contexts/NewDataContext";
import MainLayout from './components/layout/MainLayout';
import Historico from './pages/Historico';
import Proyecciones from './pages/Proyecciones';
import ChatIA from './pages/Chat';

function App() {
  return (
      <BrowserRouter>
        <DataProvider>
          <Routes>
            <Route path="/" element={<MainLayout />}>
              <Route index element={<Historico />} /> 
              <Route path="proyecciones" element={<Proyecciones />} />
              <Route path="chat-ia" element={<ChatIA />} />
            </Route>
          </Routes>
        </DataProvider>
      </BrowserRouter>
  );
}

export default App;