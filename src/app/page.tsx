import Link from 'next/link';
import AddToCart from '@/components/AddToCart';
import mysql from 'mysql2/promise';

export default async function Home() {
  let menuItems: any[] = [];

  try {
    // Abre a conexão forçando o IPv4 local fixo (evita o mapeamento para o IP de gateway do terminal 172.17.0.1)
    const connection = await mysql.createConnection({
      host: '127.0.0.1',
      user: 'root',
      password: '', // Sem senha configurada
      database: 'coral_food'
    });

    // Busca os produtos diretamente da tabela do banco de dados MySQL
    const [rows] = await connection.execute('SELECT id, name, description as `desc`, price, image FROM products LIMIT 6');
    
    if (Array.isArray(rows)) {
      menuItems = rows.map((item: any) => ({
        ...item,
        price: Number(item.price)
      }));
    }

    // Fecha a conexão após a query
    await connection.end();

  } catch (error) {
    console.error("Erro ao carregar produtos na Home:", error);
    menuItems = []; 
  }

  return (
    <main>
      {/* Seção Hero */}
      <section className="hero">
        <div className="container">
          <div className="line" style={{ margin: '0 auto 30px' }} />
          <h1>
            <span className="grad">Fresco. Saudável.<br />Irresistível.</span>
          </h1>
          <p className="subtitle">
            Descubra os sabores do oceano no coração da cidade. Marisco fresco, pratos autênticos, delivery, reservas e uma experiência única.
          </p>
          <div className="actions">
            <Link className="btn" href="/menu">Ver Menu</Link>
            <Link className="btn cyan" href="/reserva">Reservar Mesa</Link>
          </div>
        </div>
      </section>

      {/* Seção Sobre */}
      <section className="section">
        <div className="container split">
          <div>
            <p className="tag">A nossa casa</p>
            <h2 className="title">Coral Food</h2>
            <div className="line" />
            <p className="subtitle" style={{ margin: '0 0 24px' }}>
              Nascemos da paixão pelo marisco fresco e pela cozinha autêntica. Cada prato é preparado com ingredientes selecionados.
            </p>
            <div className="grid" style={{ gridTemplateColumns: 'repeat(3,1fr)' }}>
              <div className="card card-body">
                <b className="price">20+</b>
                <p>Anos</p>
              </div>
              <div className="card card-body">
                <b className="price">50+</b>
                <p>Pratos</p>
              </div>
              <div className="card card-body">
                <b className="price">5★</b>
                <p>Avaliação</p>
              </div>
            </div>
          </div>
          <img className="rounded-img" src="/images/storefront.png" alt="Coral Food restaurante" />
        </div>
      </section>

      {/* Seção Mais Pedidos */}
      <section className="section">
        <div className="container">
          <p className="tag">Mais pedidos</p>
          <h2 className="title">Comprar Online</h2>
          <div className="grid">
            {menuItems.length > 0 ? (
              menuItems.slice(0, 3).map((i: any) => (
                <div className="card" key={i.id}>
                  <img src={i.image || "/images/placeholder.png"} alt={i.name} />
                  <div className="card-body">
                    <h3>{i.name}</h3>
                    <p>{i.desc}</p>
                    <p className="price">€ {Number(i.price).toFixed(2)}</p>
                    <AddToCart item={i} />
                  </div>
                </div>
              ))
            ) : (
              <p style={{ color: '#94a3b8', gridColumn: '1/-1', textAlign: 'center', padding: '20px' }}>
                Nenhum produto cadastrado no banco de dados ainda.
              </p>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}