// src/book-category/entities/book-category.entity.ts
import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class BookCategory {
    @PrimaryGeneratedColumn('uuid') 
    id: string; 

  @Column()
  name: string;

  @Column({ nullable: true })
  description: string;
}