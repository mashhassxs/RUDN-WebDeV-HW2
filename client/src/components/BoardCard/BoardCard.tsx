import { useMutation, useQueryClient } from "@tanstack/react-query";
import { setCardDone } from "../../api/cards";
import styles from "./BoardCard.module.css";

type BoardCardProps = {
  id: string;
  title: string;
  isDone: boolean;
  onDelete: (id: string) => void;
};

export function BoardCard({ id, title, isDone, onDelete }: BoardCardProps) {
  const queryClient = useQueryClient();
  const toggleDone = useMutation({
    mutationFn: (next: boolean) => setCardDone(id, next),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cards"] });
    },
  });

  return (
    <div className={isDone ? styles.isDone : styles.card}>
      <span>{title}</span>
      <button
        className={styles.deleteBtn}
        type="button"
        disabled={toggleDone.isPending}
        onClick={() => toggleDone.mutate(!isDone)}
      >
        {isDone ? "Снять отметку" : "Отметить выполненной"}
      </button>
      <button className={styles.deleteBtn} type="button" onClick={() => onDelete(id)}>
        Удалить
      </button>
    </div>
  );
}
