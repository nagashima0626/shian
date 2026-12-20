import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { ScrollToTop } from './components/ScrollToTop';
import { BiographyPage } from './pages/BiographyPage';
import { ContactPage } from './pages/ContactPage';
import { DiscographyPage } from './pages/DiscographyPage';
import { GoodsPage } from './pages/GoodsPage';
import { InfoPage } from './pages/InfoPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ReleaseDetailPage } from './pages/ReleaseDetailPage';
import { TopPage } from './pages/TopPage';

export function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<TopPage />} />
          <Route path="/info" element={<InfoPage />} />
          <Route path="/discography" element={<DiscographyPage />} />
          <Route path="/discography/:slug" element={<ReleaseDetailPage />} />
          <Route path="/biography" element={<BiographyPage />} />
          <Route path="/goods" element={<GoodsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
