import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import ProtecaoAcademia from './components/ProtecaoAcademia';
import SiteHeader from './components/layout/SiteHeader';
import SiteFooter from './components/layout/SiteFooter';
import FloatingWhatsApp from './components/FloatingWhatsApp';

const Servicos = lazy(() => import('./pages/Servicos'));
const Contato = lazy(() => import('./pages/Contato'));
const AcademiaCatalogo = lazy(() => import('./pages/AcademiaCatalogo'));
const AcademiaPlayer = lazy(() => import('./pages/AcademiaPlayer'));
const TreinamentoHVAC = lazy(() => import('./pages/TreinamentoHVAC'));
const TreinamentoTVRProCO = lazy(() => import('./pages/TreinamentoTVRProCO'));
const TreinamentoManutencao = lazy(() => import('./pages/TreinamentoManutencao'));
const Certificados = lazy(() => import('./pages/Certificados'));
const Validar = lazy(() => import('./pages/Validar'));
const Termos = lazy(() => import('./pages/Termos'));

function RouteLoader() {
  return (
    <div className="flex-grow flex items-center justify-center min-h-[calc(100vh-4.5rem)]" role="status" aria-live="polite">
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 rounded-full border-2 border-[#176788] border-t-transparent animate-spin" aria-hidden="true" />
        <span className="text-sm text-[#556873]">Carregando…</span>
      </div>
    </div>
  );
}

function AppShell() {
  const location = useLocation();
  const path = location.pathname;

  // A Vitrine da Academia (`/academia`) opera como página editorial rolável com SiteHeader/SiteFooter.
  // Apenas as rotas internas do Player de Aulas operam em modo imersivo 100dvh (sem FloatingWhatsApp).
  const isCadWorkspaceRoute =
    path.startsWith('/academia/treinamento-') ||
    (path.startsWith('/academia/') && !path.startsWith('/academia/certificado/'));

  const wrapperClass = isCadWorkspaceRoute
    ? 'h-dvh w-screen overflow-hidden flex flex-col font-sans bg-papel selection:bg-refrigerante selection:text-white'
    : 'min-h-screen bg-papel flex flex-col font-sans selection:bg-refrigerante selection:text-white';

  return (
    <div className={wrapperClass}>
      {!isCadWorkspaceRoute && <SiteHeader />}

      <main id="conteudo-principal" tabIndex={-1} className="flex-grow flex flex-col min-h-0 focus:outline-none">
        <Suspense fallback={<RouteLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/servicos" element={<Servicos />} />
            <Route path="/contato" element={<Contato />} />
            <Route path="/academia" element={<AcademiaCatalogo />} />
            <Route
              path="/academia/treinamento-hvac"
              element={
                <ProtecaoAcademia permitirDegustacao>
                  <TreinamentoHVAC />
                </ProtecaoAcademia>
              }
            />
            <Route
              path="/academia/treinamento-manutencao-hvac"
              element={
                <ProtecaoAcademia>
                  <TreinamentoManutencao />
                </ProtecaoAcademia>
              }
            />
            <Route
              path="/academia/treinamento-tvr-pro-co"
              element={
                <ProtecaoAcademia>
                  <TreinamentoTVRProCO />
                </ProtecaoAcademia>
              }
            />
            <Route
              path="/academia/certificado/:cursoId"
              element={
                <ProtecaoAcademia>
                  <Certificados />
                </ProtecaoAcademia>
              }
            />
            <Route
              path="/academia/:id"
              element={
                <ProtecaoAcademia>
                  <AcademiaPlayer />
                </ProtecaoAcademia>
              }
            />
            <Route
              path="/certificados"
              element={
                <ProtecaoAcademia>
                  <Certificados />
                </ProtecaoAcademia>
              }
            />
            <Route path="/validar" element={<Validar />} />
            <Route path="/termos" element={<Termos />} />
          </Routes>
        </Suspense>
      </main>

      {!isCadWorkspaceRoute && <SiteFooter />}

      {/* Na vitrine pública e certificados; oculto no Player da Academia para não cobrir controles. */}
      {!isCadWorkspaceRoute && <FloatingWhatsApp />}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
