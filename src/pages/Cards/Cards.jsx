import styles from './cards.module.css';

const cores = ["#e74c3c", "#3498db", "#2ecc71", "#f39c12", "#9b59b6"];

function Card({ id, nome, descricao }) {
    const corDaBarra = cores[id % cores.length];

    return (
        <div className={styles.card}>
            <div className={styles.barra} style={{ backgroundColor: corDaBarra }}/>

            <p className={styles.nome}>{nome}</p>

            <div className={styles.descricao}>{descricao}</div>


        </div>
    );
}

export default Card;