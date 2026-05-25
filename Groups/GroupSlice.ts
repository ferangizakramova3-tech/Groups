import { createSlice } from "@reduxjs/toolkit";

type Group = {
    id: string;
    name: string;
}

export const groupSlice = createSlice({
    name: "group",
    initialState: {
        group: [] as Group[],
        name: "",
        selectedGroupId: ""
    },
    reducers: {
        setName: (state, action) => { state.name = action.payload },
        setGroups: (state, action) => { state.group = action.payload },
        addGroup: (state, action) => { state.group.push(action.payload) },
        setSelectedGroupId: (state, action) => { state.selectedGroupId = action.payload }
    }
})

export const { setName, setGroups, addGroup, setSelectedGroupId } = groupSlice.actions
export default groupSlice.reducer
