import { Todo } from '../types/todo';

export class TodoManager {
  private todos: Todo[] = [];

  addToDo(title: string): Todo {
    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      throw new Error('할 일 제목은 비어있을 수 없습니다.');
    }

    const todo: Todo = {
      id: crypto.randomUUID(),
      title: trimmedTitle,
      completed: false,
      createAt: new Date(),
    };

    this.todos.push(todo);
    return todo;
  }

  getTodos(): Todo[] {
    return [...this.todos];
  }

  toggleTodo(id: string): Todo {
    const todo = this.todos.find(t => t.id === id);
    if (!todo) {
      throw new Error('해당 할 일을 찾을 수 없습니다.');
    }
    todo.completed = !todo.completed;
    return { ...todo };
  }

  deleteTodo(id: string): void {
    const index = this.todos.findIndex(t => t.id === id);
    if (index === -1) {
      throw new Error('해당 할 일을 찾을 수 없습니다.');
    }
    this.todos.splice(index, 1);
  }

  updateTodo(id: string, newTitle: string): Todo {
    const trimmedTitle = newTitle.trim();
    if (!trimmedTitle) {
      throw new Error('할 일 제목은 비어있을 수 없습니다.');
    }

    const todo = this.todos.find(t => t.id === id);
    if (!todo) {
      throw new Error('해당 할 일을 찾을 수 없습니다.');
    }

    todo.title = trimmedTitle;
    return { ...todo };
  }
}
