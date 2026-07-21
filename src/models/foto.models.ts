import { Comentario } from "./comentario.model";
import { Usuario } from "./usuario.model";

export class Foto {
    id: number;
    ruta: string;
    descripcion: string;
    hashtags: string[];
    fechaSubida: Date;
    usuario: Usuario;
    meGusta: Usuario[];
    comentarios: Comentario[];
    constructor() { }
}