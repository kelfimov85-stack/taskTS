interface Student{
    id: number;
    name: string;
    age: number;
    grades: number[];
    isActive: boolean;
    email?: string
}

const students: Student[] = [
  {
    id: 1,
    name: "Анна Смирнова",
    age: 19,
    grades: [4, 6, 7],
    isActive: true,
    email: "anna@university.ru",
  },
  {
    id: 2,
    name: "Дмитрий Волков",
    age: 20,
    grades: [2, 9, 3],
    isActive: true,
  },
  {
    id: 3,
    name: "Елена Соколова",
    age: 21,
    grades: [1, 7, 1],
    isActive: false,
    email: "elena@university.ru",
  },
  {
    id: 4,
    name: "Максим Морозов",
    age: 19,
    grades: [5, 5 ,5 ],
    isActive: true,
  },
  {
    id: 5,
    name: "Ольга Новикова",
    age: 20,
    grades: [],
    isActive: true,
    email: "olga@university.ru",
  },
];

function getAverageGrade(student: Student) : number {
    if (student.grades.length === 0) {
    return 0;
}
    const sum = student.grades.reduce((acc, grade) => acc + grade, 0);
    return sum / student.grades.length;
}

function getActiveStudents(studentList: Student[]): Student[] {
  return studentList.filter((student) => student.isActive);
}

console.log(getAverageGrade(students[3]))
console.log(getActiveStudents(students))