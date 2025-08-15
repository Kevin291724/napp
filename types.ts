export type Todo = {
    id: string;
    title: string;
    description?: string;
};

export type TodoContextType = {
    todos: Todo[];
    addTodo: (todo: Omit<Todo, 'id'>) => void;
    getTodoById: (id: string) => Todo | undefined;
};