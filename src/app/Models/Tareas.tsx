export type estadoTarea='Pendiente'|'En Proceso'|'Completada';

export interface Tarea{
    idTarea: number;
    tituloTarea:string;
    descripcionTarea:string;
    estadoTarea:estadoTarea;
}