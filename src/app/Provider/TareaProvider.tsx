'use client'
import React, { ReactNode, useContext, useState } from 'react'
import { ContextTarea } from '../Context/ContextTarea'
import { estadoTarea, Tarea } from '../Models/Tareas'

interface Plantilla{
    children:ReactNode
}

export default function TareaProvider({children}:Plantilla){
    const [tarea, setTarea]=useState<Tarea[]>([]);

    function agregarTarea(item:Tarea){
        setTarea([...tarea,item])
    }


    function actualizarEstadoTarea(id: number, nuevoEstado: estadoTarea) {
    setTarea((prevTareas) =>
      prevTareas.map((t) =>
        t.idTarea === id ? { ...t, estadoTarea: nuevoEstado } : t
      )
    )
  }



    return(

        <ContextTarea.Provider value={{tarea,agregarTarea,actualizarEstadoTarea }}>
            {children}
        </ContextTarea.Provider>
    )



}

export function useContextTarea(){
    return useContext(ContextTarea)
}