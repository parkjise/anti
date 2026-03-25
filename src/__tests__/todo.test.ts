import { describe, it, expect, beforeEach } from 'vitest';
import { TodoManager } from '../lib/todoManager';
import { Todo } from '../types/todo';

describe('Todo Manager', () => {
  let manager: TodoManager;

  beforeEach(() => {
    manager = new TodoManager();
  });

  describe('1. addToDo', () => {
    it('새 할 일을 정상적으로 추가해야 한다', () => {
      const todo = manager.addToDo('공부하기');
      expect(todo.title).toBe('공부하기');
      expect(todo.completed).toBe(false);
      expect(todo.id).toBeDefined();
      expect(manager.getTodos()).toHaveLength(1);
    });

    it('빈 문자열로 할 일을 추가할 때 예외를 던져야 한다', () => {
      expect(() => manager.addToDo('')).toThrow('할 일 제목은 비어있을 수 없습니다.');
    });

    it('공백만 있는 문자열로 할 일을 추가할 때 예외를 던져야 한다', () => {
      expect(() => manager.addToDo('   ')).toThrow('할 일 제목은 비어있을 수 없습니다.');
    });
  });

  describe('2. getTodos', () => {
    it('초기 상태에서는 빈 배열을 반환해야 한다', () => {
      expect(manager.getTodos()).toEqual([]);
    });

    it('할 일이 추가된 후에는 추가된 할 일 목록을 반환해야 한다', () => {
      manager.addToDo('첫 번째 할 일');
      manager.addToDo('두 번째 할 일');
      const todos = manager.getTodos();
      
      expect(todos).toHaveLength(2);
      expect(todos[0].title).toBe('첫 번째 할 일');
      expect(todos[1].title).toBe('두 번째 할 일');
    });

    it('할 일 목록이 수정(직접 참조 수정 불가능 확인 등)되어도 내부 배열은 보호되어야 한다 (옵션)', () => {
      manager.addToDo('테스트');
      const todos = manager.getTodos();
      // 읽기 전용으로 반환되거나, 복사본을 반환하는지 테스트 (여기서는 복사본 반환 기대)
      todos.push({ id: 'fake', title: 'fake', completed: false, createAt: new Date() });
      expect(manager.getTodos()).toHaveLength(1);
    });
  });

  describe('3. toggleTodo', () => {
    it('완료되지 않은 할 일을 완료 상태로 변경해야 한다', () => {
      const todo = manager.addToDo('할 일 1');
      const toggledTodo = manager.toggleTodo(todo.id);
      
      expect(toggledTodo.completed).toBe(true);
      expect(manager.getTodos()[0].completed).toBe(true);
    });

    it('이미 완료된 할 일을 다시 미완료 상태로 변경해야 한다', () => {
      const todo = manager.addToDo('할 일 1');
      manager.toggleTodo(todo.id); // 완료로 변경
      const toggledTodo = manager.toggleTodo(todo.id); // 다시 미완료로 변경
      
      expect(toggledTodo.completed).toBe(false);
      expect(manager.getTodos()[0].completed).toBe(false);
    });

    it('존재하지 않는 할 일 ID로 상태를 변경하려 할 때 예외를 던져야 한다', () => {
      expect(() => manager.toggleTodo('invalid-id')).toThrow('해당 할 일을 찾을 수 없습니다.');
    });
  });

  describe('4. deleteTodo', () => {
    it('존재하는 할 일을 성공적으로 삭제해야 한다', () => {
      const todo = manager.addToDo('할 일 1');
      manager.deleteTodo(todo.id);
      
      expect(manager.getTodos()).toHaveLength(0);
    });

    it('여러 개의 할 일 중 특정 할 일만 삭제해야 한다', () => {
      const todo1 = manager.addToDo('할 일 1');
      const todo2 = manager.addToDo('할 일 2');
      manager.deleteTodo(todo1.id);
      
      const todos = manager.getTodos();
      expect(todos).toHaveLength(1);
      expect(todos[0].id).toBe(todo2.id);
    });

    it('존재하지 않는 할 일 ID를 삭제하려 할 때 예외를 던져야 한다', () => {
      expect(() => manager.deleteTodo('invalid-id')).toThrow('해당 할 일을 찾을 수 없습니다.');
    });
  });

  describe('5. updateTodo', () => {
    it('존재하는 할 일의 제목을 성공적으로 수정해야 한다', () => {
      const todo = manager.addToDo('할 일 1');
      const updatedTodo = manager.updateTodo(todo.id, '수정된 할 일 1');
      
      expect(updatedTodo.title).toBe('수정된 할 일 1');
      expect(manager.getTodos()[0].title).toBe('수정된 할 일 1');
    });

    it('존재하지 않는 할 일 ID를 수정하려 할 때 예외를 던져야 한다', () => {
      expect(() => manager.updateTodo('invalid-id', '새 제목')).toThrow('해당 할 일을 찾을 수 없습니다.');
    });

    it('수정할 제목이 빈 문자열일 경우 예외를 던져야 한다', () => {
      const todo = manager.addToDo('할 일 1');
      expect(() => manager.updateTodo(todo.id, '')).toThrow('할 일 제목은 비어있을 수 없습니다.');
    });

    it('수정할 제목이 공백만 있을 경우 예외를 던져야 한다', () => {
      const todo = manager.addToDo('할 일 1');
      expect(() => manager.updateTodo(todo.id, '   ')).toThrow('할 일 제목은 비어있을 수 없습니다.');
    });
  });
});
