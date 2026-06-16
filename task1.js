const students = [
  { name: 'Aarav', marks: 78, passed: true, subject: 'Math' },
  { name: 'Diya', marks: 42, passed: false, subject: 'Science' },
  { name: 'Kabir', marks: 88, passed: true, subject: 'Math' },
  { name: 'Meera', marks: 65, passed: true, subject: 'English' },
  { name: 'Rohan', marks: 38, passed: false, subject: 'Science' },
  { name: 'Isha', marks: 92, passed: true, subject: 'Math' },
  { name: 'Vivaan', marks: 75, passed: true, subject: 'English' },
  { name: 'Anaya', marks: 70, passed: true, subject: 'Science' }
]
const passedStudents = students.filter(student => student.marks >= 70);
console.log(passedStudents);
const totalMarks = passedStudents.reduce((total, student) => total + student.marks, 0);
console.log(totalMarks);
const toppers = students.reduce((toppers, student) => {
  if (!toppers[student.subject] || student.marks > toppers[student.subject].marks) {
    toppers[student.subject] = student;
  }
  return toppers;}, {});
console.log(toppers);