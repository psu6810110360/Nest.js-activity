/* eslint-disable prettier/prettier */
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, ManyToMany, JoinTable } from 'typeorm'; // import JoinTable มาด้วย
import { BookCategory } from '../../book-category/entities/book-category.entity';
import { User } from '../../users/entities/user.entity'; 

@Entity()
export class Book {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    title: string;

    @Column()
    author: string;

    @Column('decimal')
    price: number;

    @Column({ default: 0 })
    likeCount: number;

    @ManyToOne(() => BookCategory, (category) => category.books)
    category: BookCategory;

    @Column({ nullable: true }) 
    categoryId: string;

    @ManyToMany(() => User, (user) => user.likedBooks)
    @JoinTable()
    likedBy: User[];
}