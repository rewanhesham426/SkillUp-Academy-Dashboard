// Placeholder data – replace with real API data.
export const courses = [
  { title: 'Python for Beginners', category: 'Programming', price: 1200, avgScore: 82, completion: 76 },
  { title: 'Java Fundamentals', category: 'Programming', price: 1400, avgScore: 78, completion: 68 },
  { title: 'HTML, CSS & JavaScript', category: 'Web Development', price: 1500, avgScore: 85, completion: 81 },
  { title: 'React for Beginners', category: 'Web Development', price: 1800, avgScore: 80, completion: 64 },
  { title: 'Social Media Marketing', category: 'Digital Marketing', price: 1000, avgScore: 88, completion: 84 },
  { title: 'SEO Essentials', category: 'Digital Marketing', price: 900, avgScore: 84, completion: 79 },
]

export const initialStudents = [
  ['Ahmed Hassan', 'ahmed.hassan@example.com', '2026-05-12', 'Active'],
  ['Sara Mohamed', 'sara.mohamed@example.com', '2026-05-20', 'Active'],
  ['Omar Khaled', 'omar.khaled@example.com', '2026-06-03', 'Active'],
  ['Mona Adel', 'mona.adel@example.com', '2026-06-15', 'Inactive'],
  ['Youssef Ali', 'youssef.ali@example.com', '2026-07-01', 'Active'],
  ['Nour Ibrahim', 'nour.ibrahim@example.com', '2026-07-19', 'Active'],
  ['Hana Samir', 'hana.samir@example.com', '2026-08-05', 'Active'],
  ['Karim Mostafa', 'karim.mostafa@example.com', '2026-08-22', 'Inactive'],
  ['Laila Tarek', 'laila.tarek@example.com', '2026-09-09', 'Active'],
  ['Mahmoud Fathy', 'mahmoud.fathy@example.com', '2026-09-27', 'Active'],
  ['Salma Nabil', 'salma.nabil@example.com', '2026-10-14', 'Active'],
  ['Tamer Gamal', 'tamer.gamal@example.com', '2026-11-02', 'Active'],
].map(([name, email, joined, status], i) => ({ id: i + 1, name, email, joined, status }))

const statuses = ['Paid', 'Paid', 'Pending', 'Paid', 'Cancelled']
export const initialRegistrations = Array.from({ length: 36 }, (_, i) => {
  const month = 6 + (i % 6)
  const day = ((i * 3) % 27) + 1
  return {
    id: i + 1,
    studentId: ((i * 5) % 12) + 1,
    course: courses[(i * 7) % 6].title,
    date: `2026-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`,
    status: statuses[i % 5],
  }
})
