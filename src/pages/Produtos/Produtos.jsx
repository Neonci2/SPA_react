import styles from "./produtos.module.css";
import Card from "../Cards/Cards";

const produtos = [
  {id: 1, nome: 'Maçã', descricao: 'Colhida amanhã, entregue quem sabe. Por enquanto, aprecie a foto em 4K da fruta que você quase comeu.'},
  {id: 2, nome: 'Notebook', descricao: 'Processador ultra-rápido na teoria. Na prática, ele ainda está sendo montado em uma garagem que não sabemos onde fica.'},
  {id: 3, nome: 'Relógio', descricao: 'Não marca as horas, marca a sua espera. Vem com o fuso horário oficial do Mercado Quase Abrindo.'},
  {id: 4, nome: 'Armário', descricao: 'Ideal para guardar todas as compras que você ainda não conseguiu fazer aqui. Amplo espaço interno.'},
  {id: 5, nome: 'Cafeteira', descricao: 'Faz um café imaginário delicioso. O filtro é de papel de promessa e o pó é grão de expectativa.'},
  {id: 6, nome: 'Cadeira Gamer', descricao: 'Ergonômica e confortável para você esperar sentado a nossa inauguração oficial que está logo ali.'},
  {id: 7, nome: 'Fone de Ouvido', descricao: 'Tecnologia Noise Cancelling que abafa o som das suas próprias reclamações sobre a demora na entrega.'},
  {id: 8, nome: 'Lâmpada Inteligente', descricao: 'Ela só acende quando a gente abrir. Ou seja, por enquanto, mantenha a lanterna do celular por perto.'},
  {id: 9, nome: 'Lâmpada', descricao: 'Uma lampada que acende quando um interuptor foi precionado. Ou seja, continue com o celular por perto.'}
]

function Produto() {
  return (
    <section className={`page ${styles.homePage}`}>
      <h2 className={styles.title}>Produtos que estarão disponíveis em nossa loja</h2>

      <div className={styles.grid}>
        {produtos.map(produto => (
          <Card 
          key={produto.id} 
          nome={produto.nome} 
          descricao={produto.descricao}
          />
        ))}
      </div>

    </section>
  );
}

export default Produto;