'use strict';
const { addDays, todayISO } = require('../utils/dates');

const departments = [
  { id: 'dept_cardiology', name: 'Cardiology', icon: '❤️', description: 'Heart, blood pressure and chest pain care' },
  { id: 'dept_medicine', name: 'General Medicine', icon: '🩺', description: 'Fever, diabetes, thyroid and everyday illness' },
  { id: 'dept_pediatrics', name: 'Pediatrics', icon: '👶', description: 'Child health, vaccination and growth' },
  { id: 'dept_gynecology', name: 'Gynecology', icon: '🌸', description: 'Women health, pregnancy and fertility' },
  { id: 'dept_orthopedics', name: 'Orthopedics', icon: '🦴', description: 'Bone, joint, back pain and sports injury' },
  { id: 'dept_dermatology', name: 'Dermatology', icon: '✨', description: 'Skin, hair and allergy treatment' },
  { id: 'dept_eye', name: 'Ophthalmology', icon: '👁️', description: 'Eye checkup, cataract and vision care' },
  { id: 'dept_dental', name: 'Dental', icon: '🦷', description: 'Tooth pain, filling, scaling and braces' },
];

const WEEKDAYS = ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'];
const EVENING = ['17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00'];
const MORNING = ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '12:00'];

const doctors = [
  { id: 'doc_rahim', name: 'Dr. Md. Abdur Rahim', departmentId: 'dept_cardiology', hospital: 'National Heart Foundation, Mirpur', degree: 'MBBS, MD (Cardiology)', experienceYears: 16, fee: 1200, rating: 4.9, reviews: 412, days: WEEKDAYS, slots: EVENING, bio: 'Interventional cardiologist focused on preventive heart care for Bangladeshi families.' },
  { id: 'doc_sharmin', name: 'Dr. Sharmin Akter', departmentId: 'dept_gynecology', hospital: 'Square Hospital, Panthapath', degree: 'MBBS, FCPS (Obs & Gynae)', experienceYears: 12, fee: 1500, rating: 4.9, reviews: 638, days: WEEKDAYS, slots: EVENING, bio: 'High-risk pregnancy and fertility specialist with a gentle, patient-first approach.' },
  { id: 'doc_tanvir', name: 'Dr. Tanvir Hasan', departmentId: 'dept_medicine', hospital: 'Dhaka Medical College Hospital', degree: 'MBBS, FCPS (Medicine)', experienceYears: 11, fee: 800, rating: 4.7, reviews: 295, days: WEEKDAYS, slots: MORNING, bio: 'Diabetes and thyroid management with clear Bangla explanations for every patient.' },
  { id: 'doc_nusrat', name: 'Dr. Nusrat Jahan', departmentId: 'dept_pediatrics', hospital: 'Shishu Hospital, Shyamoli', degree: 'MBBS, DCH, FCPS (Pediatrics)', experienceYears: 9, fee: 900, rating: 4.8, reviews: 521, days: WEEKDAYS, slots: MORNING, bio: 'Newborn care, vaccination schedules and child nutrition guidance.' },
  { id: 'doc_kamal', name: 'Dr. Kamal Uddin', departmentId: 'dept_orthopedics', hospital: 'United Hospital, Gulshan', degree: 'MBBS, MS (Orthopedics)', experienceYears: 18, fee: 1800, rating: 4.8, reviews: 367, days: ['Saturday', 'Monday', 'Wednesday', 'Thursday'], slots: EVENING, bio: 'Knee replacement and sports injury surgeon.' },
  { id: 'doc_farhana', name: 'Dr. Farhana Islam', departmentId: 'dept_dermatology', hospital: 'Evercare Hospital, Bashundhara', degree: 'MBBS, DDV (Dermatology)', experienceYears: 8, fee: 1300, rating: 4.7, reviews: 248, days: WEEKDAYS, slots: EVENING, bio: 'Acne, eczema, hair fall and laser treatment specialist.' },
  { id: 'doc_arif', name: 'Dr. Arif Chowdhury', departmentId: 'dept_eye', hospital: 'Ispahani Islamia Eye Institute', degree: 'MBBS, DO, MS (Ophthalmology)', experienceYears: 14, fee: 1000, rating: 4.8, reviews: 433, days: WEEKDAYS, slots: MORNING, bio: 'Cataract surgery and diabetic eye screening.' },
  { id: 'doc_mim', name: 'Dr. Mim Rahman', departmentId: 'dept_dental', hospital: 'MediCare Dental Care, Uttara', degree: 'BDS, PGT (Orthodontics)', experienceYears: 6, fee: 700, rating: 4.9, reviews: 189, days: WEEKDAYS, slots: EVENING, bio: 'Painless root canal, scaling and braces for teens and adults.' },
  { id: 'doc_hasan', name: 'Dr. Mahmudul Hasan', departmentId: 'dept_cardiology', hospital: 'Labaid Cardiac Hospital, Dhanmondi', degree: 'MBBS, D-Card, MD', experienceYears: 13, fee: 1400, rating: 4.8, reviews: 356, days: ['Sunday', 'Tuesday', 'Thursday', 'Saturday'], slots: EVENING, bio: 'Heart failure and hypertension long-term care.' },
  { id: 'doc_ruma', name: 'Dr. Ruma Khatun', departmentId: 'dept_medicine', hospital: 'Popular Diagnostic Centre, Dhanmondi', degree: 'MBBS, MD (Internal Medicine)', experienceYears: 10, fee: 900, rating: 4.6, reviews: 204, days: WEEKDAYS, slots: EVENING, bio: 'Fever, gastric, liver and kidney follow-up care.' },
  { id: 'doc_sakib', name: 'Dr. Sakib Ahmed', departmentId: 'dept_pediatrics', hospital: 'Central Hospital, Green Road', degree: 'MBBS, FCPS (Child Health)', experienceYears: 7, fee: 800, rating: 4.7, reviews: 176, days: WEEKDAYS, slots: EVENING, bio: 'Child asthma, allergy and growth monitoring.' },
  { id: 'doc_tasnim', name: 'Dr. Tasnim Ferdous', departmentId: 'dept_gynecology', hospital: 'BRB Hospital, Panthapath', degree: 'MBBS, MS (Obs & Gynae)', experienceYears: 9, fee: 1200, rating: 4.8, reviews: 301, days: ['Saturday', 'Sunday', 'Tuesday', 'Wednesday'], slots: MORNING, bio: 'Normal delivery, PCOS and women wellness checkups.' },
];

const patients = [
  { id: 'pat_001', name: 'Md. Rabbi Rayhan', phone: '+8801780230719', age: 24, gender: 'Male', bloodGroup: 'B+', address: 'Banglamotor, Dhaka', createdAt: new Date().toISOString() },
  { id: 'pat_002', name: 'Fatema Begum', phone: '+8801912345678', age: 52, gender: 'Female', bloodGroup: 'O+', address: 'Mirpur 10, Dhaka', createdAt: new Date().toISOString() },
  { id: 'pat_003', name: 'Ariful Islam', phone: '+8801612345678', age: 31, gender: 'Male', bloodGroup: 'A+', address: 'Uttara, Dhaka', createdAt: new Date().toISOString() },
];

function seedAppointments() {
  const today = todayISO();
  return [
    { id: 'apt_seed1', serial: 'APT-00001', doctorId: 'doc_rahim', patientId: 'pat_002', patientName: 'Fatema Begum', patientPhone: '+8801912345678', date: addDays(today, 1), time: '17:00', reason: 'Chest pain and BP check', status: 'confirmed', fee: 1200, createdAt: new Date().toISOString() },
    { id: 'apt_seed2', serial: 'APT-00002', doctorId: 'doc_tanvir', patientId: 'pat_001', patientName: 'Md. Rabbi Rayhan', patientPhone: '+8801780230719', date: addDays(today, 2), time: '09:30', reason: 'Fever follow-up', status: 'confirmed', fee: 800, createdAt: new Date().toISOString() },
    { id: 'apt_seed3', serial: 'APT-00003', doctorId: 'doc_mim', patientId: 'pat_003', patientName: 'Ariful Islam', patientPhone: '+8801612345678', date: addDays(today, -1), time: '18:00', reason: 'Tooth pain', status: 'completed', fee: 700, createdAt: new Date().toISOString() },
  ];
}

function seedPrescriptions() {
  return [
    {
      id: 'rx_seed1', serial: 'RX-00001', appointmentId: 'apt_seed3', doctorId: 'doc_mim', patientId: 'pat_003',
      diagnosis: 'Pulpitis, lower right molar',
      medicines: [
        { name: 'Napa Extend 665mg', dose: '1+0+1', duration: '5 days', note: 'After food' },
        { name: 'Metronidazole 400mg', dose: '1+1+1', duration: '5 days', note: 'After food' },
      ],
      advice: 'Avoid very hot/cold food. Return after 7 days for root canal session 2.',
      createdAt: new Date().toISOString(),
    },
  ];
}

function seedData() {
  return {
    departments,
    doctors,
    patients,
    appointments: seedAppointments(),
    prescriptions: seedPrescriptions(),
  };
}

module.exports = { seedData, departments, doctors };
