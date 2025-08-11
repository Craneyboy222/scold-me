import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { User } from './User';

@Entity('audit_logs')
export class AuditLog {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => User, user => user.auditLogs)
  user: User;

  @Column()
  action: string;

  @Column('json', { nullable: true })
  details: Record<string, any>;

  @CreateDateColumn()
  timestamp: Date;
}