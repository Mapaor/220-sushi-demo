'use client'
import Image from 'next/image'
import styles from './MenuSection.module.css'

const menuItems = [
  {
    id: 1,
    image: '/destacat/uramaki1.jpg',
    title: 'Uramaki Clàssic',
    description: 'Arròs sushi, alga nori, salmó, alvocat i sèsam'
  },
  {
    id: 2,
    image: '/destacat/uramaki-tempura.jpg',
    title: 'Uramaki Tempura',
    description: 'Llagostí tempura, alvocat, maionesa spicy i tobiko'
  },
  {
    id: 3,
    image: '/destacat/sweet-martini.jpg',
    title: 'Sweet Martini',
    description: 'Vodka premium, licor de pesca i fruits vermells'
  },
  {
    id: 4,
    image: '/destacat/ramen.jpg',
    title: 'Ramen Tonkotsu',
    description: 'Brou de porc, fideus ramen, ou marinated i bambú'
  },
  {
    id: 5,
    image: '/destacat/ou-tempura-foie.jpg',
    title: 'Ou Tempura amb Foie',
    description: 'Ou de guatlla tempura, foie gras i salsa ponzu'
  },
  {
    id: 6,
    image: '/destacat/nigri-akami.jpg',
    title: 'Nigiri Akami',
    description: 'Arròs sushi, tonyina vermella extra fresca'
  },
  {
    id: 7,
    image: '/destacat/mojito.jpg',
    title: 'Mojito Japonès',
    description: 'Ron blanc, menta fresca, lima i sake'
  },
  {
    id: 8,
    image: '/destacat/mochis.jpg',
    title: 'Mochis Variats',
    description: 'Dolços japonesos de diferents sabors'
  },
  {
    id: 9,
    image: '/destacat/maki.jpg',
    title: 'Maki Salmó',
    description: 'Alga nori, arròs sushi i salmó fresc'
  },
  {
    id: 10,
    image: '/destacat/kilinaw.jpg',
    title: 'Kilinaw',
    description: 'Peix marinat amb llima, gingebre i chili'
  },
  {
    id: 11,
    image: '/destacat/gunkan.jpg',
    title: 'Gunkan',
    description: 'Arròs sushi, alga nori i ikura'
  },
  {
    id: 12,
    image: '/destacat/ganxotapa.jpg',
    title: 'Ganxo Tapa',
    description: 'Tapa de fusió japonesa amb ingredients locals'
  },
  {
    id: 13,
    image: '/destacat/futomaki.jpg',
    title: 'Futomaki',
    description: 'Maki gran amb salmó, alvocat i cogombre'
  },
  {
    id: 14,
    image: '/destacat/edamames.jpg',
    title: 'Edamames',
    description: 'Mongetes de soja bullides amb sal marina'
  },
  {
    id: 15,
    image: '/destacat/cheescake.jpg',
    title: 'Cheesecake Matcha',
    description: 'Cheesecake amb te verd matcha i galeta'
  },
  {
    id: 16,
    image: '/destacat/bol-degustacio.jpg',
    title: 'Bol Degustació',
    description: 'Varietat de sushis i sashimis seleccionats'
  },
  {
    id: 17,
    image: '/destacat/bao.jpg',
    title: 'Bao Clàssic',
    description: 'Pa al vapor amb porc confitat i salsa hoisin'
  },
  {
    id: 18,
    image: '/destacat/bao-negre.jpg',
    title: 'Bao Negre',
    description: 'Pa negre al vapor amb pulled pork i ceba'
  }
]

export default function MenuSection() {
  return (
    <section id="menu" className={`${styles.menuSection} min-h-screen`}>
      <div className="section-container">
        <h2 className={styles.sectionTitle}>Menú Destacat</h2>
        <div className={styles.menuItemsContainer}>
          {menuItems.map((item) => (
            <div key={item.id} className={styles.menuItem}>
              <div className={styles.imageContainer}>
                <Image 
                  src={item.image} 
                  alt={item.title}
                  width={200}
                  height={200}
                  className={styles.menuImage}
                />
              </div>
              <h3 className={styles.itemTitle}>{item.title}</h3>
              <p className={styles.itemDescription}>{item.description}</p>
            </div>
          ))}
        </div>
        <button 
          onClick={() => { window.location.href = '/menu-carta' }}
          className={styles.menuButton}
        >
          Mostra tota la notra carta
        </button>
      </div>
    </section>
  )
}
