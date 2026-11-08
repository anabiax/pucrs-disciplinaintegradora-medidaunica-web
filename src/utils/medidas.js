/** Definição dos campos de medidas (usada no formulário, na validação e nos cards). */
export const CAMPOS_MEDIDAS = [
  { name: 'busto', label: 'Busto', rotulo: 'busto', min: 30, max: 200, unidade: 'cm' },
  { name: 'torax', label: 'Tórax', rotulo: 'tórax', min: 30, max: 200, unidade: 'cm' },
  { name: 'cintura', label: 'Cintura', rotulo: 'cintura', min: 30, max: 200, unidade: 'cm' },
  { name: 'quadril', label: 'Quadril', rotulo: 'quadril', min: 30, max: 200, unidade: 'cm' },
  { name: 'coxa', label: 'Coxa', rotulo: 'coxa', min: 20, max: 100, unidade: 'cm' },
  {
    name: 'numeroCalcado',
    label: 'Número do calçado',
    rotulo: 'número do calçado',
    rotuloCurto: 'Calçado',
    min: 20,
    max: 52,
    passo: 0.5,
    unidade: 'BR',
  },
]
