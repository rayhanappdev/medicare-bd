'use strict';
const { HttpError } = require('../utils/http');
const { requireFields } = require('../utils/validation');

function validateDoctor(body, departments) {
  requireFields(body, ['name', 'departmentId', 'hospital', 'fee']);
  if (!departments.some((d) => d.id === body.departmentId)) {
    throw new HttpError(400, 'Unknown departmentId');
  }
  const fee = Number(body.fee);
  if (!Number.isFinite(fee) || fee < 0) throw new HttpError(400, 'fee must be a non-negative number');
  return {
    name: String(body.name).trim(),
    departmentId: body.departmentId,
    hospital: String(body.hospital).trim(),
    degree: body.degree || 'MBBS',
    experienceYears: Number(body.experienceYears || 0),
    fee,
    rating: Number(body.rating || 4.5),
    reviews: Number(body.reviews || 0),
    days: Array.isArray(body.days) && body.days.length ? body.days : ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'],
    slots: Array.isArray(body.slots) && body.slots.length ? body.slots : ['17:00', '17:30', '18:00', '18:30'],
    bio: body.bio || '',
  };
}

function withDepartment(doctor, departments) {
  const dept = departments.find((d) => d.id === doctor.departmentId);
  return { ...doctor, department: dept ? dept.name : 'General', departmentIcon: dept ? dept.icon : '🏥' };
}

module.exports = { validateDoctor, withDepartment };
