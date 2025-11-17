import React, { useState, useEffect } from "react";

const App = () => {
  // Load Notes on First Render
  const [task, setTask] = useState(() => {
    const saved = localStorage.getItem("myNotes");
    return saved ? JSON.parse(saved) : [];
  });

  // Input Fields
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [details, setDetails] = useState("");

  // Edit Mode States
  const [isEdit, setIsEdit] = useState(false); // Edit mode ON/OFF
  const [editIndex, setEditIndex] = useState(null); // Konsa Note Edit ho raha

  // Save Data in LocalStorage on every task update
  useEffect(() => {
    localStorage.setItem("myNotes", JSON.stringify(task));
  }, [task]);

  // ============== Submit Handler (Add + Update Both) ==============
  const submitHandler = (e) => {
    e.preventDefault();

    // ---------- EDIT MODE ----------
    if (isEdit) {
      const updatedNotes = [...task];
      updatedNotes[editIndex] = { title, desc, details }; // updated values
      setTask(updatedNotes);

      // reset
      setIsEdit(false);
      setEditIndex(null);
      setTitle("");
      setDesc("");
      setDetails("");
      return;
    }

    // ---------- ADD MODE ----------
    const copyTask = [...task];
    copyTask.push({ title, desc, details });
    setTask(copyTask);

    setTitle("");
    setDesc("");
    setDetails("");
  };

  // ============== Delete Note ==============
  const deleteBtn = (idx) => {
    const copyTask = [...task];
    copyTask.splice(idx, 1);
    setTask(copyTask);
  };

  // ============== Edit Note ==============
  const editBtn = (idx) => {
    const note = task[idx];

    setTitle(note.title);
    setDesc(note.desc);
    setDetails(note.details);

    setIsEdit(true); // edit mode on
    setEditIndex(idx); // konsa note edit ho raha
  };

  // ============== Cancel Edit Mode ==============
  const cancelEdit = () => {
    setIsEdit(false);
    setEditIndex(null);
    setTitle("");
    setDesc("");
    setDetails("");
  };

  return (
    <>
      <div className="notes">

        {/* ---------------- ADD / EDIT FORM ---------------- */}
        <div className="add-notes">
          <h1>{isEdit ? "EDIT NOTE" : "ADD NOTES"}</h1>

          <div className="notes-form">
            <form onSubmit={submitHandler}>
              <input
                type="text"
                placeholder="Enter Notes Title..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />

              <input
                type="text"
                placeholder="Description"
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
              />

              <textarea
                placeholder="Write Details"
                value={details}
                onChange={(e) => setDetails(e.target.value)}
              ></textarea>

              <button>{isEdit ? "Update" : "Submit"}</button>

              {isEdit && (
                <button
                  type="button"
                  style={{ background: "red", color: "white"}}
                  onClick={cancelEdit}
                >
                  Cancel
                </button>
              )}
            </form>
          </div>
        </div>

        {/* ---------------- SHOW NOTES ---------------- */}
        <div className="recent-notes">
          <h1>RECENT NOTES</h1>

          <div className="new">
            {task.map((elem, idx) => (
              <div key={idx} className="new-notes">
                <h1>{elem.title}</h1>
                <h4>{elem.desc}</h4>
                <p>{elem.details}</p>

                <div
                  className="delete"
                  style={{ display: "flex", gap: "10px" }}
                >
                  <button className="edit" onClick={() => editBtn(idx)}>Edit</button>

                  <button
                    onClick={() => deleteBtn(idx)}
                    style={{ background: "red", color: "white" }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </>
  );
};

export default App;























// import React, { useState } from 'react'

// const App = () => {
//    const [title, setTitle] = useState('')
//    const [desc, setDesc] = useState('')
//    const [details, setDetails] = useState('')
//    const [task, setTask] = useState([])
  
//     const submitHandler=(e)=>{
//         e.preventDefault()
//       const copyTask=[...task]
//       copyTask.push({title , desc , details})
//       setTask(copyTask)
//       setTitle('')
//       setDesc('')
//       setDetails('')
//     }
//     const deleteBtn=(idx)=>{
//       const copyTask=[...task]
//       copyTask.splice(idx, 1)
//       setTask(copyTask)
//     }
//   return (
//    <>
//    <div className='notes'>
//    <div className='add-notes'>
//           <h1>ADD NOTES</h1>
//           <div className='notes-form'>
//           <form onSubmit={(e)=>{
//             submitHandler(e)
//           }}>
//             <input 
//             type="text"
//              placeholder='Enter Notes Title...'
//              value={title}
//              onChange={(e)=>{
//                setTitle(e.target.value)
//              }}
//               />
//             <input type="text"
//              placeholder='Description'
//              value={desc}
//              onChange={(e)=>{
//               setDesc(e.target.value)
//              }}
//              />
//             <textarea
//             placeholder='Write Details'
//             value={details}
//             onChange={(e)=>{
//               setDetails(e.target.value)
//             }}
//             ></textarea>
//             <button>Submit</button>
//           </form>
//           </div>
//       </div>
  
//       <div className='recent-notes'>
//            <h1>RECENT NOTES</h1>
//            <div className='new'>
//             {
//               task.map(function(elem,idx){
//                 return  <div key={idx} className='new-notes'>
//                      <h1>{elem.title}</h1>
//                      <h4>{elem.desc}</h4>
//                      <p>{elem.details}</p>
//                      <div className='delete'>
//                      <button onClick={()=>{
//                          deleteBtn(idx)
//                      }}>delete</button>
//                      </div>
                     
//                 </div>
                 
//               })
//             }
//            </div>
          
//       </div>
//    </div>
    
   
   
//    </>
//   )
// }

// export default App
