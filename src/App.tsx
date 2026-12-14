import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { HomeCalendar } from './pages/HomeCalendar';
import { MiniGame19 } from './pages/MiniGame19';
import { TimelineGame22 } from './pages/TimelineGame22';
import { ChristmasEve23 } from './pages/ChristmasEve23';

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomeCalendar />} />
        <Route path="/juego-19" element={<MiniGame19 />} />
        <Route path="/historia-14" element={<TimelineGame22 />} />
        <Route path="/historia-22" element={<TimelineGame22 />} />
        <Route path="/vispera-23" element={<ChristmasEve23 />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
