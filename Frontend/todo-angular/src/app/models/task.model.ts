export interface TodoTask {
  id: number;
  title: string;
  description?: string | null;
  isCompleted: boolean;
  createdDate: string;
}

export interface SaveTodoTask {
  title: string;
  description?: string | null;
  isCompleted: boolean;
}
