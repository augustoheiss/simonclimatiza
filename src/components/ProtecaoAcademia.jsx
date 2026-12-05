// src/components/ProtecaoAcademia.jsx
// Controle de acesso VIP à Academia Simon com suporte a Aula Degustação gratuita (Aula 01-01).
// Tema unificado: "Laudo de Campo" (mesma identidade visual editorial da Home).

import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Lock,
  ShieldCheck,
  AlertCircle,
  KeyRound,
  Home,
  Sparkles,
  ArrowRight,
  GraduationCap,
} from 'lucide-react';
import { DEGUSTACAO_GRATIS } from '../data/catalogoCursosMeta';
import { isAcademiaAutenticada, autenticarAcademia } from '../utils/academiaAuth';

export default function ProtecaoAcademia({
  children,
  onVoltar,
  permitirDegustacao = false,
}) {
  const [searchParams] = useSearchParams();
  const [isAutenticado, setIsAutenticado] = useState(() => isAcademiaAutenticada());
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [tentativas, setTentativas] = useState(0);

  // Na trilha de Instalação HVAC, a Aula 01-01 ("Frio Não Existe") é liberada como Test-Drive gratuito
  const aulaParam = searchParams.get('aula');
  const emDegustacaoGratis =
    permitirDegustacao &&
    (!aulaParam || String(aulaParam) === String(DEGUSTACAO_GRATIS.aulaId));

  function handleSubmit(e) {
    e.preventDefault();

    if (autenticarAcademia(senha)) {
      setIsAutenticado(true);
      setErro('');
    } else {
      setTentativas((t) => t + 1);
      setErro(
        tentativas >= 2
          ? 'Código inválido. Peça seu código de acesso à equipe da Simon pelo WhatsApp ou pelo e-mail de contato.'
          : 'Código de acesso incorreto. Tente novamente.'
      );
      setSenha('');
    }
  }

  if (isAutenticado || emDegustacaoGratis) {
    return children;
  }

  return (
    <div className="tema-laudo min-h-dvh w-full bg-papel flex items-center justify-center px-4 sm:px-6 py-10 overflow-y-auto">
      <div className="w-full max-w-lg rounded-2xl bg-laudo border border-filete shadow-xl overflow-hidden">
        {/* Faixa superior editorial */}
        <div className="px-6 sm:px-8 pt-7 pb-5 border-b border-filete bg-gradient-to-br from-papel via-laudo to-laudo">
          <div className="flex items-center justify-between gap-3 mb-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-refrigerante-escuro/10 text-refrigerante-escuro border border-refrigerante-escuro/25">
              <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
              Área VIP · Academia Simon
            </span>
            <Link
              to="/academia"
              className="inline-flex items-center gap-1 text-xs font-semibold text-refrigerante-escuro hover:text-tinta underline underline-offset-4"
            >
              <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
              Ver vitrine dos cursos
            </Link>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-papel border border-filete flex items-center justify-center shrink-0">
              <Lock className="w-5 h-5 text-refrigerante-escuro" aria-hidden="true" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl text-tinta leading-tight">
                Desbloqueie o curso completo
              </h1>
              <p className="mt-1.5 text-sm text-aco-escuro leading-relaxed">
                Digite sua credencial de aluno para acessar todas as aulas, simuladores de campo, bancada técnica e emissão de certificado.
              </p>
            </div>
          </div>
        </div>

        {/* Formulário VIP */}
        <div className="p-6 sm:p-8 space-y-5">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="codigo-academia"
                className="block text-sm font-semibold text-tinta mb-2"
              >
                <KeyRound
                  className="w-4 h-4 inline mr-1.5 -mt-0.5 text-refrigerante-escuro"
                  aria-hidden="true"
                />
                Credencial de acesso VIP
              </label>

              <input
                id="codigo-academia"
                type="password"
                value={senha}
                onChange={(e) => {
                  setSenha(e.target.value);
                  if (erro) setErro('');
                }}
                placeholder="Digite seu código VIP…"
                autoComplete="off"
                autoFocus
                className={`w-full bg-laudo border rounded-xl px-4 py-3 text-tinta placeholder:text-aco text-sm font-semibold focus:outline-none focus:ring-2 transition-all ${
                  erro
                    ? 'border-red-500 focus:ring-red-300'
                    : 'border-filete focus:border-refrigerante-escuro focus:ring-refrigerante/30'
                }`}
                aria-describedby={erro ? 'erro-senha' : undefined}
                aria-invalid={Boolean(erro)}
              />

              {erro && (
                <div
                  id="erro-senha"
                  role="alert"
                  className="flex items-start gap-2 mt-2.5 text-red-700 font-medium text-xs leading-relaxed"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{erro}</span>
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={!senha.trim()}
              className="w-full bg-refrigerante-escuro hover:bg-tinta text-white font-semibold text-sm px-5 py-3 rounded-xl transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
            >
              Liberar acesso completo aos 5 cursos
            </button>
          </form>

          {/* Oferta de Test-Drive gratuito sem senha */}
          <div className="rounded-xl border border-filete bg-papel p-4 space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-alerta-escuro">
              <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Ainda não tem código VIP? Experimente antes!</span>
            </div>
            <p className="text-xs text-aco-escuro leading-relaxed">
              A <strong>{DEGUSTACAO_GRATIS.titulo}</strong> está liberada gratuitamente para você testar o Papo de Balcão, os simuladores e a bancada prática.
            </p>
            <Link
              to={DEGUSTACAO_GRATIS.rotaUrl}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-refrigerante-escuro hover:text-tinta"
            >
              <span>Abrir Aula 01-01 grátis agora</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="flex items-center justify-between gap-3 pt-1 text-xs">
            {typeof onVoltar === 'function' ? (
              <button
                type="button"
                onClick={onVoltar}
                className="text-aco-escuro hover:text-tinta font-semibold cursor-pointer"
              >
                ← Voltar
              </button>
            ) : (
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 text-aco-escuro hover:text-tinta font-semibold"
              >
                <Home className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Voltar ao site</span>
              </Link>
            )}
            <span className="text-aco-escuro">Exclusivo para alunos Simon</span>
          </div>
        </div>
      </div>
    </div>
  );
}
