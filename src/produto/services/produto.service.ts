import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { ILike, Repository } from "typeorm";
import { Produto } from "../entities/produto.entity";
import { CategoriasService } from "../../categorias/services/categorias.service";

@Injectable()
export class ProdutoService {

    constructor(
        @InjectRepository(Produto)
        private produtoRepository: Repository<Produto>,
        private categoriasService: CategoriasService
    ) { }

    // 🔍 Buscar todos os produtos
    async findAll(): Promise<Produto[]> {
        return await this.produtoRepository.find({
            relations: {
                categorias: true
            }
        });
    }

    // 🔍 Buscar por ID
    async findById(id: number): Promise<Produto> {

        const produto = await this.produtoRepository.findOne({
            where: { id },
            relations: {
                categorias: true
            }
        });

        if (!produto)
            throw new HttpException("Produto não encontrado!", HttpStatus.NOT_FOUND);

        return produto;
    }

    // 🔍 Buscar por nome
    async findByNome(nome: string): Promise<Produto[]> {

        return await this.produtoRepository.find({
            where: {
                nome: ILike(`%${nome}%`)
            },
            relations: {
                categorias: true
            }
        });
    }

    // ➕ Criar produto
    async create(produto: Produto): Promise<Produto> {

        if (!produto.categorias || !produto.categorias.id) {
            throw new HttpException("Categoria é obrigatória!", HttpStatus.BAD_REQUEST);
        }

        const categoriaExistente = await this.categoriasService.findById(produto.categorias.id);

        if (!categoriaExistente) {
            throw new HttpException("Categoria não encontrada!", HttpStatus.NOT_FOUND);
        }

        return await this.produtoRepository.save(produto);
    }

    // 🔄 Atualizar produto
    async update(produto: Produto): Promise<Produto> {

        await this.findById(produto.id);

        if (produto.categorias && produto.categorias.id) {
            await this.categoriasService.findById(produto.categorias.id);
        }

        return await this.produtoRepository.save(produto);
    }

    // ❌ Deletar produto
    async delete(id: number): Promise<void> {

        const produto = await this.findById(id);

        await this.produtoRepository.delete(produto.id);
    }

}