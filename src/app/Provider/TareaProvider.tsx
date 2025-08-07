'use client'
import React, { ReactNode, useContext, useState } from 'react'
import { ContextTarea } from '../Context/ContextTarea'
import { Tarea } from '../Models/Tarea'

interface Template {
    children: ReactNode

}


export default function TareaProvider({children}:Template) {
    const [tarea, setTarea]=useState<Tarea[]>([]);

    function agregarTarea(item:Tarea){
        setTarea([...tarea,item])
    }

function cambiarEstado(id: number) {
  console.log("Cambiando estado de:", id);

  const nuevasTareas = tarea.map(tarea =>
    tarea.idTarea === id
      ? {
          ...tarea,
          estado:
            tarea.Estado === 'Pendiente'
              ? 'En Proceso'
              : tarea.Estado === 'En Proceso'
              ? 'Completado'
              : 'Pendiente'
        }
      : tarea
  );

  setTarea(nuevasTareas);
}


    return (
        <ContextTarea.Provider value={{tarea, agregarTarea, cambiarEstado }}>
            {children}
        </ContextTarea.Provider>
    )
}

export function useContextTarea(){
    return useContext(ContextTarea)
}