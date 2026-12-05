// src/pages/TreinamentoManutencao.jsx
// Player Interativo da Academia Simon para o Curso Avançado de Manutenção HVAC.

import React from 'react';
import SimonCadWorkbench from '../components/workbench/SimonCadWorkbench';

export default function TreinamentoManutencao() {
  return <SimonCadWorkbench cursoId="manutencao-hvac" initialLessonId="m02-01" initialViewport="aula" />;
}
