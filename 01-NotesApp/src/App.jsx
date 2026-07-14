import { useState } from "react";

const App = () => {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [task, setTask] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();

    if (!title.trim() || !details.trim()) {
      alert("Please fill all fields.");
      return;
    }

    setTask([...task,
      {
      id: Date.now(),
      title,
      details,
      time: new Date().toLocaleString(),
      },
    ]);

    setTitle("");
    setDetails("");
  };

  const deleteNote = (id) => {
    setTask(task.filter((note) => note.id !== id));
  };

  return (
    <div className="min-h-screen lg:flex bg-black text-white">
      {/* Left Side */}
      <form
        onSubmit={submitHandler}
        className="flex gap-4 lg:w-1/2 p-10 flex-col items-start"
      >
        <h1 className="text-4xl mb-2 font-bold">Add Notes</h1>

        <input
          type="text"
          placeholder="Enter Notes Heading"
          className="px-5 py-2 w-full font-medium border-2 rounded outline-none"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Write Details here"
          className="px-5 py-2 w-full h-32 font-medium border-2 rounded outline-none"
          value={details}
          onChange={(e) => setDetails(e.target.value)}
        />

        <button
          type="submit"
          className="bg-white text-black w-full py-2 rounded font-medium active:scale-95"
        >
          Add Note
        </button>
      </form>

      {/* Right Side */}
      <div className="lg:w-1/2 lg:border-l-2 p-10">
        <h1 className="text-4xl font-bold">Recent Notes</h1>

        <div className="flex flex-wrap gap-5 mt-6">
          {task.length === 0 ? (
            <p className="text-gray-400">No notes added yet.</p>
          ) : (
            task.map((note) => (
              <div
                key={note.id}
                style={{
                  backgroundImage:
                    "url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')",
                }}
                className="h-52 w-40 bg-cover rounded-xl text-black pt-9 pb-4 px-4 flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-lg font-bold leading-tight">
                    {note.title}
                  </h3>
                  <p className="text-[10px] text-gray-500">{note.time}</p>

                  <p className="mt-2 text-xs text-gray-700 overflow-auto">
                   {note.details}
                  </p>
                </div>

                <button
                  onClick={() => deleteNote(note.id)}
                  className="w-full bg-red-500 text-white py-1 rounded text-xs font-bold active:scale-95"
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default App;