export interface TodoTypes {
  id: number | string;
  title: string;
  completed?: boolean;
  pending?: boolean;
  status?: "completed" | "pending";
  dateCreated: string;
}
