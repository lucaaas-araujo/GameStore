import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { ILike, Repository } from "typeorm";
import { Categorias } from "../entities/categorias.entity";

@Injectable()
export class CategoriasService {

    constructor(
        @InjectRepository(Categorias)
        private categoriasRepository: Repository<Categorias>
    ) { }

    // 🔍 Buscar todas as categorias
    async findAll(): Promise<Categorias[]> {
        return await this.categoriasRepository.find({
            relations: {
                produto: true
            }
        });
    }

    // 🔍 Buscar por ID
    async findById(id: number): Promise<Categorias> {
        const categorias = await this.categoriasRepository.findOne({
            where: { id },
            relations: {
                produto: true
            }
        });

        if (!categorias)
            throw new HttpException("Categoria não encontrada!", HttpStatus.NOT_FOUND);

        return categorias;
    }

    // 🔍 Buscar por descrição
    async findAllByDescricao(descricao: string): Promise<Categorias[]> {
        return await this.categoriasRepository.find({
            where: {
                descricao: ILike(`%${descricao}%`)
            },
            relations: {
                produto: true
            }
        });
    }

    // ➕ Criar categoria
    async create(categorias: Categorias): Promise<Categorias> {
        return await this.categoriasRepository.save(categorias);
    }

    // 🔄 Atualizar categoria
    async update(categorias: Categorias): Promise<Categorias> {

        await this.findById(categorias.id);

        return await this.categoriasRepository.save(categorias);
    }

    // ❌ Deletar categoria
    async delete(id: number): Promise<void> {

        const categorias = await this.findById(id);

        await this.categoriasRepository.remove(categorias);
    }

}