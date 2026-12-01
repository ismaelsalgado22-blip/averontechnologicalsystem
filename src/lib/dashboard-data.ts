export type UpcomingAppointment = {
  id: string;
  scheduled_at: string;
  status: string;
  title: string;
  technician_name: string | null;
  contact_name?: string;
  clients?: { name: string } | null;
};

export function upcomingAppointments(registered: UpcomingAppointment[], guests: UpcomingAppointment[], now: Date) {
  return [...registered, ...guests]
    .filter(row => ['agendado', 'confirmado'].includes(row.status) && new Date(row.scheduled_at).getTime() >= now.getTime())
    .sort((a, b) => new Date(a.scheduled_at).getTime() - new Date(b.scheduled_at).getTime())
    .slice(0, 6);
}

export function localMonthStart(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-01`;
}