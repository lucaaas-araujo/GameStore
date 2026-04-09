import { IsNotEmpty } from "class-validator";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Produto } from "../../produto/entities/produto.entity";

@Entity({name: "tb_categorias"})
export class Categorias {

    @PrimaryGeneratedColumn()
    id!: number;

    @IsNotEmpty()
    @Column({length: 100, nullable: false})
    plataforma!: string;

    @IsNotEmpty()
    @Column({length: 255, nullable: false})
    descricao!: string;

    @OneToMany(() => Produto, (produto) => produto.categorias)
    produto!: Produto[];
}