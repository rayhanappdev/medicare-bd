'use strict';
const store = require('../models/store');
const { todayISO, addDays } = require('../utils/dates');

function getStats() {
  const data = store.load();
  const today = todayISO();
  const byStatus = { confirmed: 0, completed: 0, cancelled: 0, 'no-show': 0 };
  let revenue = 0;
  for (const a of data.appointments) {
    byStatus[a.status] = (byStatus[a.status] || 0) + 1;
    if (a.status === 'completed' || a.status === 'confirmed') revenue += a.fee || 0;
  }
  const byDepartment = data.departments.map((dept) => {
    const doctorIds = data.doctors.filter((d) => d.departmentId === dept.id).map((d) => d.id);
    return {
      department: dept.name,
      icon: dept.icon,
      doctors: doctorIds.length,
      appointments: data.appointments.filter((a) => doctorIds.includes(a.doctorId)).length,
    };
  });
  const next7Days = Array.from({ length: 7 }, (_, i) => {
    const date = addDays(today, i);
    return {
      date,
      appointments: data.appointments.filter((a) => a.date === date && a.status === 'confirmed').length,
    };
  });
  return {
    totals: {
      doctors: data.doctors.length,
      departments: data.departments.length,
      patients: data.patients.length,
      appointments: data.appointments.length,
      prescriptions: data.prescriptions.length,
      revenueBdt: revenue,
      todayAppointments: data.appointments.filter((a) => a.date === today && a.status === 'confirmed').length,
      upcoming: data.appointments.filter((a) => a.date >= today && a.status === 'confirmed').length,
    },
    byStatus,
    byDepartment,
    next7Days,
  };
}

module.exports = { getStats };
