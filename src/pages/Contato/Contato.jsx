import styles from "./Contato.module.css";

function Contato() {
  return (
    <section className={`page ${styles.contatoPage}`}>
      <h2 className={styles.title}>Contato</h2>

      <p>
        Mande sua mensagem! Responderemos assim que instalarmos o roteador
      </p>
      <p>Nossas informações de contato:</p>
      <p>Email: JaVai@gmail.com</p>
      <p>Telefone: (xx) 1234-5678</p>
      <p>Instagram: @Mercado_quese_lá!!!!</p>

      <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
        <div className={styles.field}>
          <label>Nome</label>
          <input type="text" placeholder="Ex: Nome" className={styles.input} />
        </div>

        <div className={styles.field}>
          <label>Email:</label>
          <input type="email" placeholder="nome@gmail.com" className={styles.input} />
        </div>

        <div className={styles.field}>
          <label>Mensagem</label>
          <textarea placeholder="Escreva aqui sua reclamação" className={styles.textarea}></textarea>
        </div>

        <button type="submit" className={styles.button}>
          Enviar
        </button>
      </form>

    </section>
  );
}

export default Contato;
