import { useEffect } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { FacultiesPage } from './pages/FacultiesPage';
import { DepartmentsPage } from './pages/DepartmentsPage';
import { AdmissionsPage } from './pages/AdmissionsPage';
import { StudentsPage } from './pages/StudentsPage';
import { TeachersPage } from './pages/TeachersPage';
import { NewsPage } from './pages/NewsPage';
import { NewsDetailPage } from './pages/NewsDetailPage';
import { InternationalPage } from './pages/InternationalPage';
import { ResearchPage } from './pages/ResearchPage';
import { ContactsPage } from './pages/ContactsPage';

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname, hash]);

  return null;
}

function NotFoundPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
      <div className="font-[var(--font-mono)] text-sm font-semibold text-[#9E7421]">404</div>
      <h1 className="mt-2 font-[var(--font-display)] text-3xl font-semibold text-[#0B1F3A] sm:text-4xl">
        Страница не найдена
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-slate-600">
        Запрашиваемый раздел отсутствует. Воспользуйтесь навигацией или вернитесь на главную страницу НИУ КЭУ им. М. Рыскулбекова.
      </p>
      <div className="mt-7">
        <Link
          to="/"
          className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#0B1F3A] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#132E53]"
        >
          Вернуться на главную
        </Link>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="flex min-h-screen flex-col bg-white text-[#0B1F3A]">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/faculties" element={<FacultiesPage />} />
            <Route path="/departments" element={<DepartmentsPage />} />
            <Route path="/admissions" element={<AdmissionsPage />} />
            <Route path="/students" element={<StudentsPage />} />
            <Route path="/faculty-staff" element={<TeachersPage />} />
            <Route path="/news" element={<NewsPage />} />
            <Route path="/news/:id" element={<NewsDetailPage />} />
            <Route path="/international" element={<InternationalPage />} />
            <Route path="/research" element={<ResearchPage />} />
            <Route path="/contacts" element={<ContactsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
