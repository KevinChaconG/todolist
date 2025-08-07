import styles from "./page.module.css";
import TareaProvider from "./Provider/TareaProvider";
import TareaForm from "./Components/TareaForm";
import TablaTareas from "./Components/TablaTareas";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>

        <h1>To Do List</h1>

        <TareaProvider>
          <TareaForm></TareaForm>
          <TablaTareas></TablaTareas>

        </TareaProvider>
        
      </main>
    </div>
  );
}
