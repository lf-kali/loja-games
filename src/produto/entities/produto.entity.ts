import { IsNotEmpty } from "class-validator";
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Categoria } from "../../categoria/entities/categoria.entity";

@Entity({name: "tb_produtos"})
export class Produto {

    @PrimaryGeneratedColumn()
    id: number;

    @IsNotEmpty()
    @Column({length: 255, nullable: false})
    nome: string;

    @IsNotEmpty()
    @Column({type: "decimal", precision: 6, scale: 2, nullable: false})
    preco: number;

    @IsNotEmpty()
    @Column({length: 255, nullable: false})
    marca: string;

    @Column({length: 255, nullable: true})
    descricao: string;

    @ManyToOne(() => Categoria, (categoria) => categoria.produtos, {onDelete: 'CASCADE'})
    categoria: Categoria;
}