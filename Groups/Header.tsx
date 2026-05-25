import "./Header.css"
import Rodal from "rodal"
import "rodal/lib/rodal.css"
import { useEffect, useState } from "react"
import axios from "axios"
import { useAppDispatch, useAppSelector } from "./hook"
import { setName, setGroups, addGroup } from "../Groups/GroupSlice"
import {
    setFullname,
    setEmail,
    setAge,
    setStudents,
    addStudent,
    setGroupId,
    clearStudentForm,
    setLoading,
    setError
} from "../Groups/StudentSlice"

function Header() {
    const dispatch = useAppDispatch()
    const { group, name } = useAppSelector((state) => state.group)
    const { fullname, age, email, groupId ,loading,error} = useAppSelector((state) => state.student)

    const [groupModal, setGroupModal] = useState(false)
    const [studentModal, setStudentModal] = useState(false)

    useEffect(() => {
        async function getData() {
            try {
                dispatch(setLoading(true))
                const groupsRes = await axios.get("http://localhost:3000/groups")
                const studentsRes = await axios.get("http://localhost:3000/student")

                dispatch(setGroups(groupsRes.data))
                dispatch(setStudents(studentsRes.data))
                dispatch(setLoading(false))
            } catch (error) {
                dispatch(setError("Ma'lumotlarni olishda xatolik yuz berdi"))
            }
        }

        getData()
    }, [])

    async function handleSaveGroup() {
        const res = await axios.post("http://localhost:3000/groups", { name })

        dispatch(addGroup(res.data))
        dispatch(setName(""))
        setGroupModal(false)
    }

    async function handleSaveStudent() {
        const res = await axios.post("http://localhost:3000/student", {
            groupId,
            fullname,
            age,
            email
        })

        dispatch(addStudent(res.data))
        dispatch(clearStudentForm())
        setStudentModal(false)
    }

    function openStudentModal() {
        dispatch(clearStudentForm())
        setStudentModal(true)
    }
    if(!loading){
        return <div>Loading...</div>
    }

    return (
        <div className="header">
            <div className="logo">EduCRM</div>

            <div className="search">
                <input placeholder="Search by Group Name" />
            </div>

            <div className="context">
                <button className="btn-add-group" onClick={() => setGroupModal(true)}>
                    Add Group
                </button>
                <button className="btn-add-student" onClick={openStudentModal}>
                    Add Student
                </button>
            </div>

            <Rodal
                visible={groupModal}
                onClose={() => setGroupModal(false)}
                width={430}
                height={260}
                customStyles={{ borderRadius: "18px", padding: 0 }}
            >
                <div className="modal-head">
                    <h3>Yangi guruh</h3>
                </div>

                <div className="modal-body-c">
                    <label>Guruh nomi</label>
                    <input
                        className="modal-input"
                        placeholder="Masalan: Frontend N15"
                        value={name}
                        onChange={(e) => dispatch(setName(e.target.value))}
                    />
                </div>

                <div className="modal-foot">
                    <button className="btn-cancel" onClick={() => setGroupModal(false)}>
                        Bekor
                    </button>
                    <button className="btn-save" onClick={handleSaveGroup}>
                        Saqlash
                    </button>
                </div>
            </Rodal>

            <Rodal
                visible={studentModal}
                onClose={() => setStudentModal(false)}
                width={430}
                height={520}
                customStyles={{ borderRadius: "18px", padding: 0 }}
            >
                <div className="modal-head">
                    <h3>Yangi talaba</h3>
                </div>

                <div className="modal-body-c">
                    <label>To'liq ism</label>
                    <input
                        className="modal-input"
                        placeholder="Ism Familiya"
                        value={fullname}
                        onChange={(e) => dispatch(setFullname(e.target.value))}
                    />

                    <label>Yosh</label>
                    <input
                        className="modal-input"
                        type="number"
                        placeholder="Yosh"
                        value={age}
                        onChange={(e) => dispatch(setAge(Number(e.target.value)))}
                    />

                    <label>Email</label>
                    <input
                        className="modal-input"
                        placeholder="email@gmail.com"
                        value={email}
                        onChange={(e) => dispatch(setEmail(e.target.value))}
                    />

                    <label>Guruh</label>
                    <select
                        className="modal-input"
                        value={groupId}
                        onChange={(e) => dispatch(setGroupId(e.target.value))}
                    >
                        <option value="">Guruhni tanlang</option>
                        {group.map((item) => (
                            <option key={item.id} value={item.id}>
                                {item.name}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="modal-foot">
                    <button className="btn-cancel" onClick={() => setStudentModal(false)}>
                        Bekor
                    </button>
                    <button className="btn-save" onClick={handleSaveStudent}>
                        Qo'shish
                    </button>
                </div>
            </Rodal>
        </div>
    )
}

export default Header

