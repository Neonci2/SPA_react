import styles from "./promoções.module.css";
import Card from "../Cards/Cards";

const promoções = [
  {id: 1, nome: 'Armário', descricao: 'Ideal para guardar todas as compras que você ainda não conseguiu fazer aqui. Amplo espaço interno.'},
  {id: 2, nome: 'Cafeteira', descricao: 'Faz um café imaginário delicioso. O filtro é de papel de promessa e o pó é grão de expectativa.'},
  {id: 3, nome: 'Cadeira Gamer', descricao: 'Ergonômica e confortável para você esperar sentado a nossa inauguração oficial que está logo ali.'},
  {id: 4, nome: 'Lâmpada', descricao: 'Uma lampada que acende quando um interuptor foi precionado. Ou seja, continue com o celular por perto.'}
]

function Promoção() {
  return (
    <section className={`page ${styles.homePage}`}>
      <h2 className={styles.title}>Produtos que estarão em promoção em nossa loja</h2>

      <div className={styles.grid}>
        {promoções.map(Promoção => (
          <Card 
          key={Promoção.id} 
          nome={Promoção.nome} 
          descricao={Promoção.descricao}
          />
        ))}
      </div>

    </section>
  );
}

export default Promoção;