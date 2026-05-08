import "../styles/App.css";
import Input from "../components/input";
import { useState, useEffect } from "react";
import RadioGroup from "../components/radiogrup";
import Button from "../components/button";
import Card from "../components/card";

function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });
  const [form, setForm] = useState({});

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    setTodos([...todos, form]);
    setForm({ title: "", desc: "", status: "To do" });
  };

  return (
    <div className="min-h-screen bg-slate-900 p-6 flex justify-center">
      <div className="w-full max-w-2xl">

        {/* HEADER */}
        <h1 className="text-4xl font-bold text-white text-center mb-8">
          TO DO LIST
        </h1>

        {/* FORM */}
        <div className="bg-slate-800 p-6 rounded-2xl shadow-lg mb-8 space-y-5">

          <Input
            label="Judul"
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Masukkan judul"
          />

          <Input
            label="Deskripsi"
            name="desc"
            placeholder="Masukkan deskripsi"
            onChange={handleChange}
            value={form.desc}
          />

          <RadioGroup
            label="Status"
            name="status"
            options={["To do", "In Progress", "Done"]}
            value={form.status}
            onChange={handleChange}
          />

          <Button onClick={handleSubmit}>
            Tambah Task
          </Button>
        </div>

        {/* TODO LIST */}
        <div className="grid gap-4">
          {todos.map((todo, index) => (
            <Card
              key={index}
              title={todo.title}
              desc={todo.desc}
              status={todo.status}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;