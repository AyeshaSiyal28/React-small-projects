import React, { createContext, useReducer, useEffect } from "react";
import api from "../services/api.js";
import { v4 as uuid } from "uuid";

export const ProjectContext = createContext();

const initialState = {
  projects: [],
  tasks: [],
  loading: false,
  error: null
};

function reducer(state, action) {
  switch (action.type) {
    case "SET_LOADING":
      return { ...state, loading: action.payload };
    case "SET_PROJECTS":
      return { ...state, projects: action.payload };
    case "ADD_PROJECT":
      return { ...state, projects: [action.payload, ...state.projects] };
    case "UPDATE_PROJECT":
      return {
        ...state,
        projects: state.projects.map((p) => (p.id === action.payload.id ? action.payload : p))
      };
    case "DELETE_PROJECT":
      return { ...state, projects: state.projects.filter((p) => p.id !== action.payload) };
    case "SET_TASKS":
      return { ...state, tasks: action.payload };
    case "ADD_TASK":
      return { ...state, tasks: [action.payload, ...state.tasks] };
    case "DELETE_TASK":
      return { ...state, tasks: state.tasks.filter((t) => t.id !== action.payload) };
    case "TOGGLE_TASK":
      return { ...state, tasks: state.tasks.map(t => t.id === action.payload ? { ...t, completed: !t.completed } : t) };
    case "ERROR":
      return { ...state, error: action.payload };
    default:
      return state;
  }
}

export const ProjectProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  // load projects & tasks
  useEffect(() => {
    const load = async () => {
      dispatch({ type: "SET_LOADING", payload: true });
      try {
        const [pRes, tRes] = await Promise.all([api.get("/projects"), api.get("/tasks")]);
        dispatch({ type: "SET_PROJECTS", payload: pRes.data });
        dispatch({ type: "SET_TASKS", payload: tRes.data });
      } catch (err) {
        dispatch({ type: "ERROR", payload: err.message });
      } finally {
        dispatch({ type: "SET_LOADING", payload: false });
      }
    };
    load();
  }, []);

  // Projects API wrappers
  const addProject = async (project) => {
    try {
      const body = { ...project };
      const res = await api.post("/projects", body);
      dispatch({ type: "ADD_PROJECT", payload: res.data });
      return res.data;
    } catch (err) {
      dispatch({ type: "ERROR", payload: err.message });
      throw err;
    }
  };

  const updateProject = async (id, updates) => {
    try {
      const res = await api.patch(`/projects/${id}`, updates);
      dispatch({ type: "UPDATE_PROJECT", payload: res.data });
      return res.data;
    } catch (err) {
      dispatch({ type: "ERROR", payload: err.message });
      throw err;
    }
  };

  const deleteProject = async (id) => {
    try {
      await api.delete(`/projects/${id}`);
      dispatch({ type: "DELETE_PROJECT", payload: id });
    } catch (err) {
      dispatch({ type: "ERROR", payload: err.message });
    }
  };

  // Tasks
  const addTask = async (task) => {
    try {
      const res = await api.post("/tasks", task);
      dispatch({ type: "ADD_TASK", payload: res.data });
      return res.data;
    } catch (err) {
      dispatch({ type: "ERROR", payload: err.message });
      throw err;
    }
  };

  const deleteTask = async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      dispatch({ type: "DELETE_TASK", payload: id });
    } catch (err) {
      dispatch({ type: "ERROR", payload: err.message });
    }
  };

  const toggleTask = async (id) => {
    try {
      const task = state.tasks.find(t => t.id === id);
      if (!task) return;
      const res = await api.patch(`/tasks/${id}`, { completed: !task.completed });
      dispatch({ type: "TOGGLE_TASK", payload: id });
      return res.data;
    } catch (err) {
      dispatch({ type: "ERROR", payload: err.message });
    }
  };

  return (
    <ProjectContext.Provider value={{
      ...state,
      addProject,
      updateProject,
      deleteProject,
      addTask,
      deleteTask,
      toggleTask
    }}>
      {children}
    </ProjectContext.Provider>
  );
};