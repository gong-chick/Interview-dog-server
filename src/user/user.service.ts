import { Injectable } from '@nestjs/common';

export interface User {
  id: number;
  name: string;
  email: string;
}

@Injectable()
export class UserService {
  private users: User[] = [
    { id: 1, name: 'John Doe', email: 'john.doe@example.com' },
    { id: 2, name: 'Jane Doe', email: 'jane.doe@example.com' },
    { id: 3, name: 'John Smith', email: 'john.smith@example.com' },
    { id: 4, name: 'Jane Smith', email: 'jane.smith@example.com' },
    { id: 5, name: 'John Doe', email: 'john.doe@example.com' },
    { id: 6, name: 'Jane Doe', email: 'jane.doe@example.com' },
    { id: 7, name: 'John Smith', email: 'john.smith@example.com' },
    { id: 8, name: 'Jane Smith', email: 'jane.smith@example.com' },
  ];

  findAll(): User[] {
    return this.users;
  }

  findOne(id: number): User | undefined {
    return this.users.find((user) => user.id === id);
  }

  create(user: Omit<User, 'id'>): User {
    const newUser = { ...user, id: this.users.length + 1 };
    this.users.push(newUser);
    return newUser;
  }
}
