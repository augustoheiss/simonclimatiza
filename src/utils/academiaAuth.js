// src/utils/academiaAuth.js
// Helpers leves de controle de acesso VIP da Academia no localStorage.
// ATENÇÃO: isto não é autenticação de servidor; serve apenas para separar alunos convidados
// da vitrine pública enquanto o backend real não é introduzido.

export const CHAVE_STORAGE_ACADEMIA = 'simon_academia_auth';
const SENHA_MESTRE = 'SIMON-VIP';

export function isAcademiaAutenticada() {
  try {
    return localStorage.getItem(CHAVE_STORAGE_ACADEMIA) === 'true';
  } catch {
    return false;
  }
}

export function validarCodigoAcademia(codigo) {
  return String(codigo || '').trim().toUpperCase() === SENHA_MESTRE;
}

export function autenticarAcademia(codigo) {
  if (!validarCodigoAcademia(codigo)) return false;
  try {
    localStorage.setItem(CHAVE_STORAGE_ACADEMIA, 'true');
  } catch {
    // Ignora erro de quota/privado
  }
  return true;
}

export function desautenticarAcademia() {
  try {
    localStorage.removeItem(CHAVE_STORAGE_ACADEMIA);
  } catch {
    // Ignora erro de storage
  }
}
