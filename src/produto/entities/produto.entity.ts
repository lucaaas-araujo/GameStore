import { IsNotEmpty } from "class-validator";
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Categorias } from "../../categorias/entities/categorias.entity";


@Entity({name: "tb_gamestore"})
export class Produto {

    @PrimaryGeneratedColumn()
    id!: number;

    @IsNotEmpty()
    @Column({length: 25, nullable: false})
    nome!: string;

    @IsNotEmpty()
    @Column({length: 255, nullable: false})
    descricao!: string;

    @IsNotEmpty()
    @Column({type: "decimal", precision: 7, scale: 2, nullable: false})
    preco!: number;

    @ManyToOne(() => Categorias, (categorias) => categorias.produto, {
        onDelete: "CASCADE"
    })
    categorias!: Categorias;



}