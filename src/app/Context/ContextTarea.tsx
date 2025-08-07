import {createContext} from "react"
import { Tarea } from "../Models/Tarea"

export const ContextTarea=createContext({
    tarea: [] as Tarea[],
    agregarTarea: (item: Tarea) =>{},
    cambiarEstado: (id: number) => {}
});

