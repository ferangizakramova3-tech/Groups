import { createSlice } from "@reduxjs/toolkit";
import { error } from "console";

type Student = {
    id: string;
    groupId: string;
    fullname: string;
    age: number;
    email: string;
    loading:boolean;
    error:string
}

export const StudentSlice = createSlice({
    name: "student",
    initialState: {
        student: [] as Student[],
        fullname: "",
        age: 0,
        email: "",
        groupId: "",
        editId: "",
        loading:false,
        error:"",
    },
    reducers: {
        setFullname: (state, action) => { state.fullname = action.payload },
        setAge: (state, action) => { state.age = action.payload },
        setEmail: (state, action) => { state.email = action.payload },
        setGroupId: (state, action) => { state.groupId = action.payload },
        setStudents: (state, action) => { state.student = action.payload },
        addStudent: (state, action) => { state.student.push(action.payload) },

        deleteStudent: (state, action) => {
            state.student = state.student.filter((item) => item.id !== action.payload)
        },

        startEditStudent: (state, action) => {
            const found = state.student.find((item) => item.id === action.payload)

            if (found) {
                state.fullname = found.fullname
                state.age = found.age
                state.email = found.email
                state.groupId = found.groupId
                state.editId = found.id
            }
        },

        editStudent: (state) => {
            const index = state.student.findIndex((item) => item.id === state.editId)

            if (index !== -1) {
                state.student[index] = {
                    id: state.editId,
                    fullname: state.fullname,
                    age: state.age,
                    email: state.email,
                    groupId: state.groupId,
                    loading:state.loading,
                    error:state.error
                }
            }

            state.fullname = ""
            state.age = 0
            state.email = ""
            state.groupId = ""
            state.editId = ""
        },

        clearStudentForm: (state) => {
            state.fullname = ""
            state.age = 0
            state.email = ""
            state.groupId = ""
            state.editId = ""
        },
setLoading:(state,action)=>{state.loading=action.payload},
setError:(state,action)=>{state.error=action.payload}
    }
})

export const {
    setFullname,
    setAge,
    setEmail,
    setGroupId,
    setStudents,
    addStudent,
    deleteStudent,
    startEditStudent,
    editStudent,
    clearStudentForm,
    setLoading,
    setError
} = StudentSlice.actions

export default StudentSlice.reducer

