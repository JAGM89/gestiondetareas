'use client'
import React from "react"
import { useContextTarea } from "../Provider/TareaProvider"
import { estadoTarea } from "../Models/Tareas"

export default function TablaTareas() {
  const { tarea, actualizarEstadoTarea } = useContextTarea()

  return (
    <div>
      <h2>Lista de Tareas</h2>

      <table border={1}>
        <thead>
          <tr>
            <th>id Tarea</th>
            <th>Titulo Tarea</th>
            <th>Descripcion Tarea</th>
            <th>Estado Tarea</th>
          </tr>
        </thead>
        <tbody>
          {
            tarea.map((t) => (
              <tr key={t.idTarea}>
                <td>{t.idTarea}</td>
                <td>{t.tituloTarea}</td>
                <td>{t.descripcionTarea}</td>
                <td>
                  <select
                    value={t.estadoTarea}
                    onChange={(e) =>
                      actualizarEstadoTarea(t.idTarea, e.target.value as estadoTarea)
                    }
                  >
                    <option value="Pendiente">Pendiente</option>
                    <option value="En Proceso">En Proceso</option>
                    <option value="Completada">Completada</option>
                  </select>
                </td>
              </tr>
            ))
          }
        </tbody>
      </table>
    </div>
  )
}
