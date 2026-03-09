interface TeacherType {
    id: number,
    fullName:string,
    type:string,
    age:number
  }
  interface StudentType {
    id: number,
    fullName:string,
    age:number,
    inDebt:boolean
  }


  export const studentList:StudentType[] = [
    {
      id: 1,
      fullName: "Abdulboriy To'lqinov",
      age: 20,
      inDebt: false
    }, {
      id: 2,
      fullName: "Kamolov Abubakir",
      age: 19,
      inDebt: false
    }, {
      id: 3,
      fullName: "Yusupov Salohiddin",
      age: 20,
      inDebt: true
    }, {
      id: 4,
      fullName: "Mirzaev Abdulloh",
      age: 20,
      inDebt: true
    }, {
      id: 5,
      fullName: "Ergashev Oyatulloh",
      age: 24,
      inDebt: true
    },
  ]
  

export const teacherList:TeacherType[] = [
    {
      id:1,
      fullName: "Jane Doe",
      type: "main",
      age: 32
    },
    {
      id:2,
      fullName: "Kyle Crane",
      type: "main",
      age: 32
    },
    {
      id:3,
      fullName: "Michael Jordan",
      type: "main",
      age: 47
    },
    {
      id:4,
      fullName: "Jaffret Epstein",
      type: "support",
      age:39
    },
    {
      id:5,
      fullName: "Alex Anderson",
      type: "support",
      age: 25
    }
  ]