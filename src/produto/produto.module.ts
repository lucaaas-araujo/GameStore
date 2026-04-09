import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Produto } from './entities/produto.entity';
import { ProdutoController } from './controllers/produto.controller';
import { ProdutoService } from './services/produto.service';
import { CategoriasModule } from '../categorias/categorias.module';

@Module({
    imports: [
        TypeOrmModule.forFeature([Produto]),
        CategoriasModule
    ],
    providers: [ProdutoService],
    controllers: [ProdutoController],
})
export class ProdutoModule {}