import styles from "./Home.module.css";
import Card from "../Cards/Cards";

const principios = [
  {id:1, nome: 'Amanhã a gente inaugura', descricao: 'Nada no site está disponível agora, mas tudo estará "com certeza" amanhã. O cliente nunca compra, ele apenas cultiva a esperança.'},
  {id:2, nome: 'Estoque de Schrödinger', descricao: 'O produto está no depósito e, ao mesmo tempo, não está. Só saberemos a verdade quando a nota fiscal (que ainda não foi impressa) for emitida.'},
  {id:3, nome: 'Horário de Funcionamento Flexível', descricao: 'Abrimos sempre 15 minutos depois que você desiste de esperar e fechamos 5 minutos antes de você chegar.'},
]

const motivos = [
  {id:1, nome: 'Economia 100% Garantida', descricao: 'Como nada está à venda ainda, seu dinheiro continua rendendo na sua conta. É o único mercado que ajuda você a poupar por pura falta de opção.'},
  {id:2, nome: 'Experiência Zen', descricao: 'Diferente dos outros mercados que te bombardeiam com ofertas, aqui oferecemos apenas o silêncio e a paz de um carrinho de compras vazio. Sem estresse, sem filas, sem produtos.'},
  {id:3, nome: 'Suporte Emocional', descricao: 'Nossa equipe especializada em "dar um jeitinho" está pronta para te ouvir, mas não para resolver, já que o sistema ainda está sendo instalado.'},
]

function Home() {
  return (
    <section className={`page ${styles.homePage}`}>
      <h2 className={styles.title}>Bem vindo ao mercado quase aberto, estamos quase abrindo!</h2>
      <p>Esta loja que vai ser fundada tem como objetivo oferecer produtos de qualidade e um excelente atendimento aos seus clientes.</p>

      <p>Abaixo veja os pincipios que nossa loja busca seguir:</p>

      <div className={styles.grid}>
        {principios.map(principio => (
          <Card 
          key={principio.id} 
          nome={principio.nome} 
          descricao={principio.descricao}
          />
        ))}
      </div>

      <p>Agora porque você deveria escolher a nossa loja? pelos simples motivos abaixo:</p>

      <div className={styles.grid}>
        {motivos.map(motivo => (
          <Card 
          key={motivo.id} 
          nome={motivo.nome} 
          descricao={motivo.descricao}
          />
        ))}
      </div>

    </section>
  );
}

export default Home;