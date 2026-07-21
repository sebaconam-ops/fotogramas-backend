import { Foto } from "./foto.model";

export class Usuario {
    nombreUsuario: string;
    email: string;
    password: string;
    fechaRegistro: Date;
    fotoPerfil: string;
    seguidores: Usuario[];
    siguiendo: Usuario[];
    fotosSubidas: Foto[];


    constructor() {
    }
}