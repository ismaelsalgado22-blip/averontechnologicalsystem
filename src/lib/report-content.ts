export function filledPairs(pairs: [string, unknown][]): [string, string][] {
  return pairs.filter(([, value]) => value != null && String(value).trim() !== '' && !['—', '-'].includes(String(value).trim())).map(([label, value]) => [label, String(value).trim()]);
}
export function reportClientPairs(client: Record<string, unknown> | null): [string, string][] {
  if (!client) return [];
  return filledPairs([
    [client['kind'] === 'pj' ? 'Razão social' : 'Cliente', client['name']],
    [client['kind'] === 'pj' ? 'CNPJ' : 'CPF', client['document']],
    ['Endereço', ['address', 'number', 'complement', 'district', 'city', 'state'].map(key => client[key]).filter(value => value != null && String(value).trim()).join(', ')],
    ['CEP', client['zip_code']],
  ]);
}