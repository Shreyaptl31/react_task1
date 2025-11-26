import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../App.css';

function Todo() {
    const [tasks, setTasks] = useState([]);

    const { register, handleSubmit, reset } = useForm();

    // submit form 
    const onSubmit = (data) => {
        if (data.task.trim()) {
            setTasks([...tasks, { id: Date.now(), text: data.task, completed: false }]);
            reset();
        }
    };

    // remove task 
    const removeTask = (id) => {
        setTasks(tasks.filter(task => task.id !== id));
    };

    // completed 
    const toggleComplete = (id) => {
        setTasks(tasks.map(task =>
            task.id === id ? { ...task, completed: !task.completed } : task
        ));
    };

    return (
        <div className="container mt-5">
            <h1 className="text-center mb-4">Todo List</h1>

            <form onSubmit={handleSubmit(onSubmit)} className="input-group mb-3">
                <input
                    type="text"
                    className="form-control"
                    placeholder="Add a new task"
                    {...register("task", { required: true })}
                />
                <button type="submit" className="btn btn-primary">Add Task</button>
            </form>

            <ul className="list-group">
                {tasks.map(task => (
                    <li
                        key={task.id}
                        className={`list-group-item d-flex justify-content-between align-items-center ${task.completed ? 'list-group-item-success' : ''}`}
                    >
                        <div>
                            <input
                                type="checkbox"
                                checked={task.completed}
                                onChange={() => toggleComplete(task.id)}
                                className="me-2"
                            />
                            <span style={{ textDecoration: task.completed ? 'line-through' : 'none' }}>
                                {task.text}
                            </span>
                        </div>
                        <button className="btn btn-danger btn-sm" onClick={() => removeTask(task.id)}>Remove</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default Todo;