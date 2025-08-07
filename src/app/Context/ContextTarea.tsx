import { createContext } from "react";
import { estadoTarea, Tarea } from "../Models/Tareas";

interface TareaContextType {
  tarea: Tarea[];
  agregarTarea: (item: Tarea) => void;
  actualizarEstadoTarea: (id: number, nuevoEstado: estadoTarea) => void;
}

export const ContextTarea = createContext<TareaContextType>({
  tarea: [],
  agregarTarea: () => {},
  actualizarEstadoTarea: () => {},
});
