import {Entity, Column, PrimaryGeneratedColumn, IntegerType} from 'typeorm';
@Entity("Users")
export class User {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({nullable: false})
    username: string;
    
    @Column({nullable : false})
    password: string;
}