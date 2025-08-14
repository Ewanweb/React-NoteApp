import { useState } from "react";
import TextInput from "./inputs/TextInput";
import SelectInput from "./inputs/SelectInput";
import TextAreaInput from "./inputs/TextAreaInput";

const NoteForm = ({ notes, setNotes }) => {
  const [formData, setFormData] = useState({
    title: "",
    priority: "Medium",
    category: "Work",
    description: "",
  });

  const [isFormVisible, setIsFormVisible] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Validation
    if (!formData.title || !formData.description) return;

    // Create Object
    const newNote = { id: Date.now(), ...formData };

    // AddNote To State
    setNotes([newNote, ...notes]);

    // Reset Form Data
    setFormData({
      title: "",
      priority: "Medium",
      category: "Work",
      description: "",
    });

    setIsFormVisible(false);
  };

  return (
    <>
      {/* Toggle Button */}
      <button
        onClick={() => setIsFormVisible(!isFormVisible)}
        className="w-full bg-gray-100 border border-gray-300 text-purple-800 py-2 rounded-lg cursor-pointer hover:bg-purple-300 hover:border-purple-300 transition mb-4"
      >
        {isFormVisible ? "Hide Form" : "Add new Note"}
      </button>

      {/* Form */}
      {isFormVisible && (
        <form onSubmit={handleSubmit} className="mb-6">
          <TextInput
            label="Title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required={true}
          />
          <SelectInput
            label="Priority"
            name="priority"
            value={formData.priority}
            onChange={handleChange}
            options={[
              { value: "High", label: "High" },
              { value: "Medium", label: "Medium" },
              { value: "Low", label: "Low" },
            ]}
          />
          <SelectInput
            label="Category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            options={[
              { value: "Personal", label: "Personal" },
              { value: "Work", label: "Work" },
              { value: "Idea", label: "Idea" },
            ]}
          />
          <TextAreaInput
            label="Description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            required={true}
          />
          <button className="w-full bg-purple-600 text-white py-2 rounded-lg cursor-pointer hover:bg-purple-700">
            Add Note
          </button>
        </form>
      )}
    </>
  );
};

export default NoteForm;
