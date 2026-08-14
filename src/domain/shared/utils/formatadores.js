export function formatarMoeda(valor) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(Number(valor ?? 0))
}

export function formatarData(data) {
  if (!data) {
    return '—'
  }

  const [ano, mes, dia] = String(data).slice(0, 10).split('-')

  return `${dia}/${mes}/${ano}`
}

export function formatarCompetencia(competencia) {
  if (!competencia) {
    return '—'
  }

  const [ano, mes] = String(competencia).split('-')

  return `${mes}/${ano}`
}

export function aplicarMascaraDocumento(valor) {
  const digitos = String(valor ?? '').replace(/\D/g, '')

  if (digitos.length <= 11) {
    return digitos
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d{1,2})$/, '$1-$2')
  }

  return digitos
    .slice(0, 14)
    .replace(/(\d{2})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1/$2')
    .replace(/(\d{4})(\d{1,2})$/, '$1-$2')
}
