import { useEffect, useState } from "react"
import axios from "axios"
import Rodal from "rodal"
import "rodal/lib/rodal.css"
import { setGroups, setSelectedGroupId } from "../Groups/GroupSlice"
import {
    setStudents,
    deleteStudent,
    startEditStudent,
    editStudent,
    setFullname,
    setAge,
    setEmail,
    setGroupId,
    clearStudentForm
} from "../Groups/StudentSlice"
import { useAppDispatch, useAppSelector } from "./hook"
import "./GroupContext.css"

function GroupContext() {
    const dispatch = useAppDispatch()
    const { group, selectedGroupId } = useAppSelector((state) => state.group)
    const { student, fullname, age, email, groupId, editId } = useAppSelector((state) => state.student)

    const [editModal, setEditModal] = useState(false)

    useEffect(() => {
        async function getData() {
            try {
                const groupsRes = await axios.get("http://localhost:3000/groups")
                const studentsRes = await axios.get("http://localhost:3000/student")

                dispatch(setGroups(groupsRes.data))
                dispatch(setStudents(studentsRes.data))
            } catch (error) {
                console.log(error)
            }
        }

        getData()
    }, [])

    const filteredStudents = student.filter(
        (item) => String(item.groupId) === String(selectedGroupId)
    )

    const selectedGroup = group.find(
        (item) => String(item.id) === String(selectedGroupId)
    )

    async function handleDelete(id: string) {
        await axios.delete(`http://localhost:3000/student/${id}`)
        dispatch(deleteStudent(id))
    }

    function handleEdit(id: string) {
        dispatch(startEditStudent(id))
        setEditModal(true)
    }

    async function handleSaveEdit() {
        await axios.put(`http://localhost:3000/student/${editId}`, {
            groupId,
            fullname,
            age,
            email
        })

        dispatch(editStudent())
        setEditModal(false)
    }

    function closeEditModal() {
        dispatch(clearStudentForm())
        setEditModal(false)
    }

    return (
        <div className="gc-wrap">
            <div className="gc-section-title">Guruhlar</div>

            <div className="gc-grid">
                {group.map((item) => (
                    <div
                        className={`gc-card ${String(selectedGroupId) === String(item.id) ? "gc-card-active" : ""}`}
                        key={item.id}
                        onClick={() => dispatch(setSelectedGroupId(item.id))}
                    >
                        <div className="gc-avatar">
                           
                        </div>
                        <div className="gc-name">{item.name}</div>
                        
                    </div>
                ))}
            </div>

            {selectedGroupId !== "" && (
                <div className="gc-table-wrap">
                    <div className="gc-table-header">
                        <div>
                            <h3>{selectedGroup?.name} talabalari</h3>
                         
                        </div>
                        <span>{filteredStudents.length} ta</span>
                    </div>

                    <table className="gc-table">
                        <thead>
                            <tr>
                                <th>N</th>
                                <th>Ism Familiya</th>
                                <th>Yosh</th>
                                <th>Email</th>
                                <th>Amallar</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredStudents.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="gc-empty">
                                        Bu guruhda talabalar yo'q
                                    </td>
                                </tr>
                            ) : (
                                filteredStudents.map((item, index) => (
                                    <tr key={item.id}>
                                        <td>{index + 1}</td>
                                        <td>
                                            <div className="gc-student">
                                                
                                                {item.fullname}
                                            </div>
                                        </td>
                                        <td>{item.age}</td>
                                        <td>{item.email}</td>
                                        <td>
                                            
                                        </td>
                                        <td>
                                            <div className="gc-actions">
                                                <button
                                                    className="gc-edit"
                                                    onClick={() => handleEdit(item.id)}
                                                >
                                                    Edit
                                                </button>
                                                <button
                                                    className="gc-delete"
                                                    onClick={() => handleDelete(item.id)}
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            )}

            <Rodal
                visible={editModal}
                onClose={closeEditModal}
                width={430}
                height={520}
                customStyles={{ borderRadius: "18px", padding: 0 }}
            >
                <div className="modal-head">
                    <h3>Talabani tahrirlash</h3>
                </div>

                <div className="modal-body-c">
                    <label>To'liq ism</label>
                    <input
                        className="modal-input"
                        value={fullname}
                        onChange={(e) => dispatch(setFullname(e.target.value))}
                    />

                    <label>Yosh</label>
                    <input
                        className="modal-input"
                        type="number"
                        value={age}
                        onChange={(e) => dispatch(setAge(Number(e.target.value)))}
                    />

                    <label>Email</label>
                    <input
                        className="modal-input"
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
                    <button className="btn-cancel" onClick={closeEditModal}>
                        Bekor
                    </button>
                    <button className="btn-save" onClick={handleSaveEdit}>
                        Saqlash
                    </button>
                </div>
            </Rodal>
        </div>
    )
}

export default GroupContext

