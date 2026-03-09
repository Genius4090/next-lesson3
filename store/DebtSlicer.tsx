import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface StudentType {
  id: number
  fullName: string
  age: number
  inDebt: boolean
}

interface initialStateType {
  debtCount : number,
  debtedStudents : StudentType[]
}
const initialState: initialStateType = {
    debtCount : 0,
    debtedStudents: []
}


export const DebtSlicer = createSlice({
  name: "debt",
  initialState,
  reducers : {
    addDebt:(state,action: PayloadAction<StudentType>) => {
    const student = action.payload
    if(student.inDebt){
      const isExists = state.debtedStudents.find(item => item.id === student.id)
      if(!isExists){
        state.debtedStudents.push(student)
        state.debtCount += 1        
      }
    }
    },
    removeDebt:(state,action) => {
      state.debtedStudents = state.debtedStudents.filter(item => item.id !== action.payload)
state.debtCount = state.debtedStudents.length
    }
  }
})


export const { addDebt,removeDebt} = DebtSlicer.actions