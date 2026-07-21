import { Usuario } from "./usuario.model";

export class Comentario {
    id: number;
    texto: string;
    fecha: Date;
    usuario: Usuario;
    constructor() { }
}