import { describe, expect, test } from 'bun:test';
import { localMonthStart, upcomingAppointments } from './dashboard-data.ts';

const appointment = (id, status, scheduled_at) => ({ id, status, scheduled_at, title: 'Atendimento', technician_name: null });
describe('Indicadores da agenda', () => {
  test('inclui contatos sem cadastro junto aos clientes cadastrados', () => {
    const rows = upcomingAppointments([appointment('cliente', 'agendado', '2026-11-10T15:00:00Z')], [{ ...appointment('contato', 'confirmado', '2026-11-10T14:00:00Z'), contact_name: 'Contato' }], new Date('2026-11-10T12:00:00Z'));
    expect(rows.map(row => row.id)).toEqual(['contato', 'cliente']);
  });
  test('não exibe atendimentos cancelados, realizados ou passados como próximos', () => {
    const rows = upcomingAppointments(['cancelado', 'realizado'].map(status => appointment(status, status, '2026-11-10T15:00:00Z')), [appointment('passado', 'agendado', '2026-11-09T15:00:00Z')], new Date('2026-11-10T12:00:00Z'));
    expect(rows).toEqual([]);
  });
  test('limita a lista aos seis próximos atendimentos', () => {
    expect(upcomingAppointments(Array.from({length: 8}, (_, i) => appointment(String(i), 'agendado', `2026-11-${11+i}T15:00:00Z`)), [], new Date('2026-11-10T12:00:00Z')).map(row => row.id)).toEqual(['0','1','2','3','4','5']);
  });
  test('usa o mês do calendário local', () => {
    expect(localMonthStart(new Date(2026, 10, 30, 23, 59))).toBe('2026-11-01');
  });
});