import { expect, test } from 'bun:test';
import { reportPdf } from './pdf.ts';

test('laudo com texto extenso cria mais de uma página sem descartar a conclusão', async () => {
  const result = await reportPdf({company:{name:'Empresa de teste',tagline:'Serviços'},report:{number:'TESTE',inspection_date:'2026-12-03',diagnosis:'Verificação de medições e documentação técnica. '.repeat(700),recommendation:'Conclusão final preservada'},client:{name:'Cliente de teste'},equipment:null});
  const source = await result.blob.text();
  expect((source.match(/\/Type \/Page\b/g) ?? []).length).toBeGreaterThan(1);
  expect(source).toContain('Conclus');
  URL.revokeObjectURL(result.url);
});