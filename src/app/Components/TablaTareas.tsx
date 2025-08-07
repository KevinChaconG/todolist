'use client'
import React from 'react'
import { useContextTarea } from '../Provider/TareaProvider'

export default function TablaTareas() {
    const { tarea, cambiarEstado } = useContextTarea();

  return (
    <div>
        <h3>Tareas Pendientes</h3>

        <br></br>

        <table>

        <thead>
            <tr>
            <th>ID</th>
            <th>Titulo</th>
            <th>Descripción</th>
            <th>Estado</th>
            </tr>

        </thead>

        <tbody>
            {
                tarea.map((tarea)=>(
                    <tr key={tarea.idTarea}>
                        <td>{tarea.idTarea}</td>
                        <td>{tarea.Titulo}</td>
                        <td>{tarea.Descripcion}</td>
                        <td>{tarea.Estado}</td>
                        <td>
                            <button onClick={() => cambiarEstado(tarea.idTarea)}>
                                Actualizar
                            </button>
                        </td>
                    </tr>
                ))
            }
        </tbody>
        </table>

    </div>
  )
}
