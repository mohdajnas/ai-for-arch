import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './Layout';
import DailyUpdatesFeed from './pages/DailyUpdatesFeed';
import SiteProgressGallery from './pages/SiteProgressGallery';
import HomeDashboard from './pages/HomeDashboard';
import ProjectDetails from './pages/ProjectDetails';
import DocumentsAndVault from './pages/DocumentsAndVault';
import ConstructionTimeline from './pages/ConstructionTimeline';
import PaymentManagement from './pages/PaymentManagement';
import MaterialSelections from './pages/MaterialSelections';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/homedashboard" replace />} />
          <Route path="/dailyupdatesfeed" element={<DailyUpdatesFeed />} />
          <Route path="/siteprogressgallery" element={<SiteProgressGallery />} />
          <Route path="/homedashboard" element={<HomeDashboard />} />
          <Route path="/projectdetails" element={<ProjectDetails />} />
          <Route path="/documentsandvault" element={<DocumentsAndVault />} />
          <Route path="/constructiontimeline" element={<ConstructionTimeline />} />
          <Route path="/paymentmanagement" element={<PaymentManagement />} />
          <Route path="/materialselections" element={<MaterialSelections />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
