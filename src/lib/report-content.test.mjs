import { expect, test } from 'bun:test';
import { filledPairs, reportClientPairs } from './report-content.ts';
test('laudo inclui CPF e todas as partes do endereço disponíveis', () => {
  expect(reportClientPairs({kind:'pf',name:'Cliente',document:'529.982.247-25',address:'Rua A',number:'15',complement:'Sala 2',district:'Centro',city:'São Paulo',state:'SP',zip_code:'01001-000'})).toEqual([
    ['Cliente','Cliente'],['CPF','529.982.247-25'],['Endereço','Rua A, 15, Sala 2, Centro, São Paulo, SP'],['CEP','01001-000'],
  ]);
});
test('laudo utiliza CNPJ para pessoa jurídica', () => {
  expect(reportClientPairs({kind:'pj',name:'Empresa',document:'11.222.333/0001-81'})).toContainEqual(['CNPJ','11.222.333/0001-81']);
});
test('laudo vazio não produz placeholders nem seções com conteúdo vazio', () => {
  expect(filledPairs([['A',''],['B',null],['C','   '],['D','—'],['E','-']])).toEqual([]);
});
test('laudo parcial preserva apenas valores preenchidos', () => {
  expect(filledPairs([['Tensão','220 V'],['Pressão',null],['Diagnóstico',' Revisar sensor ']])).toEqual([['Tensão','220 V'],['Diagnóstico','Revisar sensor']]);
});