import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createCard } from "../../api/cards";
import styles from "./NewCardForm.module.css";

export function NewCardForm() {
  const [title, setTitle] = useState("");
  const queryClient = useQueryClient();
  const trimmed = title.trim();

  const mutation = useMutation({
    mutationFn: createCard,
    onSuccess: () => {
      setTitle("");
      queryClient.invalidateQueries({ queryKey: ["cards"] });
    },
  });

  return (
    <form
      className={styles.form}
      onSubmit={(event) => {
        event.preventDefault();
        if (!trimmed) return;
        mutation.mutate(trimmed);
      }}
    >
      <input
        className={styles.input}
        placeholder="Название карточки"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />
      <button className={styles.button} type="submit" disabled={!trimmed || mutation.isPending}>
        Добавить
      </button>
    </form>
  );
}
