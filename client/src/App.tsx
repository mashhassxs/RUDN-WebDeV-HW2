import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { BoardHeader } from "./components/BoardHeader/BoardHeader";
import { BoardColumn } from "./components/BoardColumn/BoardColumn";
import { NewCardForm } from "./components/NewCardForm/NewCardForm";
import styles from "./App.module.css";
import { deleteCard, fetchCards } from "./api/cards";
import { useBoardFiltersStore } from "./store/useBoardFiltersStore";

function App() {
  const queryClient = useQueryClient();
  const hideDone = useBoardFiltersStore((state) => state.hideDone);
  const { data: cards = [], isLoading } = useQuery({
    queryKey: ["cards", hideDone],
    queryFn: () => fetchCards(hideDone),
  });

  const removeCard = useMutation({
    mutationFn: deleteCard,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cards"] });
    },
  });

  return (
    <div className={styles.app}>
      <BoardHeader />
      <main className={styles.board}>
        <NewCardForm />
        <div className={styles.columns}>
          {isLoading ? (
            <p>Загрузка…</p>
          ) : (
            <BoardColumn
              cards={cards}
              onDelete={(id) => {
                if (!window.confirm("Удалить карточку?")) return;
                removeCard.mutate(id);
              }}
            />
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
