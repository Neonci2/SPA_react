import styles from "./Sobre.module.css";

function Sobre() {
  return (
    <section className={`page ${styles.sobrePage}`}>
      <h2 className={styles.title}>Sobre</h2>
      <p>
        Sobre a nossa futura loja:
      </p>
      <p>Tudo começou em 2026, quando decidimos que o mundo estava rápido demais. Criamos uma loja que não corre, não abre e, principalmente, não te atende agora.</p>
      <p>
        Nossa missão é Postergar qualquer tipo de transação comercial até que o cliente esqueça o que queria comprar, nossa visão de futuro é se tornar a maior loja do mundo que quase vendeu alguma coisa em 2030 e os nossos valores são: Procrastinação ética, enrolação de qualidade e paciência budista.
      </p>
      <p>Porque escolher a nossa loja:</p>
      <ul>
        <li>Experiência de compra 100% livre de produtos: foco total na sua imaginação.</li>
        <li>Atendimento que é tão lento que se torna uma experiência zen.</li>
        <li>Preços que são tão bons que você nem vai acreditar quando finalmente os ver.</li>
      </ul>
    </section>
  );
}

export default Sobre;
