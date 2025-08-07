'use client'
import React, { useEffect, useState } from "react";
import { useContextTarea } from "../Provider/TareaProvider";
import { estadoTarea, Tarea } from "../Models/Tareas";

export default function FormularioTarea(){
    const [tituloTarea,setTituloTarea]= useState<string>('')
    const [descripcionTarea,setDescripcionTarea]=useState<string>('')
    const [estadoTarea,setEstadoTarea]=useState<estadoTarea>('Pendiente')
  

    const {agregarTarea, tarea }=useContextTarea();
    
    function agregarTareaFormulario(e:React.FormEvent){
         e.preventDefault();

         let tarea:Tarea={
            idTarea:Date.now(),
            tituloTarea:tituloTarea,
            descripcionTarea:descripcionTarea,
           estadoTarea:estadoTarea

         }

         agregarTarea(tarea);
         alert('Tarea Agregada')

    }

    useEffect(()=>{
        alert('Cantidad de elementos en la lista'+tarea.length)
    },[tarea])

    return(
        <div>
            <h2>Formulario Para Agregar Las Tareas</h2>
            <form onSubmit={agregarTareaFormulario}>
                <input type="text" placeholder="Titulo Tarea"
                value={tituloTarea}
                onChange={(e)=>setTituloTarea(e.target.value)}
                />

                <input type="text" placeholder="Descripcion Tarea"
                value={descripcionTarea}
                onChange={(e)=>setDescripcionTarea(e.target.value)}
                />
                
                <select value={estadoTarea} onChange={(e) => setEstadoTarea(e.target.value as estadoTarea)}>
                    <option value="Pendiente">Pendiente</option>
                    <option value="En Proceso">En Proceso</option>
                    <option value="Completada">Completada</option>
                </select>
                <button type="submit">Agregar Tarea</button>

            </form>
        </div>
    )



}