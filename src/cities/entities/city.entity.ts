import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
//Entity decorador que convierte esta clase en una tabla de base de datos 
//PrimaryGeneratedColumn decorador para la columna que sera clave primaria auto incrementa id
//Column decorador para cada columna de la tabla

@Entity({ name: 'cities' })//le dice a typeorm esta clase representa la tabla cities en postgre

export class City { //cada instancia de la clase city crea una fila de la tabla
  @PrimaryGeneratedColumn() //genera automaticamente un id unico para cada ciudad
  id: number;

  @Column({ unique: true }) //indica que es una columna en la tabla y tambien no se pueddn repetir 
  name: string;

  @Column({ type: 'text', nullable: true })//sirve para poder informcaion a la ciudad
  description: string;

  @Column({ type: 'boolean', default: true })//para ver si esta activo o no
  active: boolean;
}
