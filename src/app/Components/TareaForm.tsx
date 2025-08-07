'use client'
import React, { useEffect, useState } from 'react'
import { useContextTarea } from '../Provider/TareaProvider'
import { Tarea } from '../Models/Tarea'

export default function TareaForm() {

  const [titulo, setTitulo]=useState<string>('')
  const [descripcion, setDescripcion]=useState<string>('')
  const [Estado, setEstado]=useState<string>('')

  const {agregarTarea, tarea}=useContextTarea();

  function agregarTareaForm(e:React.FormEvent){
    e.preventDefault();

    if(titulo=='' || descripcion==''|| Estado=='')
      return

    let tarea: Tarea ={
      idTarea: Date.now(),
      Titulo:titulo,
      Descripcion:descripcion,
      Estado: 'Pendiente'
    }

    agregarTarea(tarea);
    alert('Tarea Agregada con Exito')

  }

  return (
    <div>
      <h2>Agregar Nuevas Tareas</h2>

      <form onSubmit={agregarTareaForm}>

        <input type="text" placeholder='Nombre de nueva tarea'
        value={titulo}
        onChange={(e)=>setTitulo(e.target.value)}

        />
        
        <input type="text" placeholder='Descripción de nueva tarea'
        value={descripcion}
        onChange={(e)=>setDescripcion(e.target.value)}

        />

         <select value={Estado} onChange={(e) => setEstado(e.target.value)}>
            <option value="">Seleccione un estado</option>
            <option value="Pendiente">Pendiente</option>
         </select>

        <br></br>

        <button type='submit'>Agregar Tarea</button>


      </form>
    </div>
  )
}
