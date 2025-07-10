import styles from './MenuCarta.module.css'

export default function Menu() {
  return (
    <div className={styles.menuContainer}>
      {/* Header */}
      <h1 className={styles.headerTitle}>CARTA</h1>

      {/* Two Column Layout - Entrants and Chef Recommendations */}
      <div className={styles.twoColumnGrid}>
        {/* Left Column - Entrants */}
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>ENTRANTS</h2>

          <div className={styles.menuItems}>
            <div className={styles.menuItem}>
              <div className={styles.itemHeader}>
                <span className={styles.itemName}>EDAMAMES</span>
                <span className={styles.itemPrice}>6</span>
              </div>
              <p className={styles.itemDescription}>Amb sal, oli de trufa o kimchi</p>
            </div>

            <div className={styles.menuItem}>
              <div className={styles.itemHeader}>
                <span className={styles.itemName}>POLLASTRE KARAAGE</span>
                <span className={styles.itemPrice}>8</span>
              </div>
              <p className={styles.itemDescription}>Amb maionesa de kimchi i ous de peix volador</p>
            </div>

            <div className={styles.menuItem}>
              <div className={styles.itemHeader}>
                <span className={styles.itemName}>TAKOYAKIS</span>
                <span className={styles.itemPrice}>6,5</span>
              </div>
              <p className={styles.itemDescription}>Amb katsobushi, maio japo i teriyaki</p>
            </div>

            <div className={styles.menuItem}>
              <div className={styles.itemHeader}>
                <span className={styles.itemName}>GYOZES DE POLLASTRE</span>
                <span className={styles.itemPrice}>5,5</span>
              </div>
              <p className={styles.itemDescription}>Al vapor, amb teriyaki</p>
            </div>

            <div className={styles.menuItem}>
              <div className={styles.itemHeader}>
                <span className={styles.itemName}>GYOZES DE MARISC</span>
                <span className={styles.itemPrice}>6</span>
              </div>
              <p className={styles.itemDescription}>Al vapor, amb un cruixent de tinta</p>
            </div>

            <div className={styles.menuItem}>
              <div className={styles.itemHeader}>
                <span className={styles.itemName}>TEMPURA DE VERDURES</span>
                <span className={styles.itemPrice}>8,5</span>
              </div>
              <p className={styles.itemDescription}>Mix de verdures en tempura acompanyat d&apos;una salsa ponzu</p>
            </div>

            <div className={styles.menuItem}>
              <div className={styles.itemHeader}>
                <span className={styles.itemName}>LLAGOSTINS EN TEMPURA</span>
                <span className={styles.itemPrice}>8,5</span>
              </div>
              <p className={styles.itemDescription}>Amb una maio de tinta de calamar</p>
            </div>

            <div className={styles.menuItem}>
              <div className={styles.itemHeader}>
                <span className={styles.itemName}>YAKISOBA</span>
                <span className={styles.itemPrice}>10</span>
              </div>
              <p className={styles.itemDescription}>
                Noodles al wok saltejats amb verdures i topping d&apos;ou a planxa i katsobushi
              </p>
            </div>

            <div className={styles.menuItem}>
              <div className={styles.itemHeader}>
                <span className={styles.itemName}>SUNOMONO</span>
                <span className={styles.itemPrice}>7</span>
              </div>
              <p className={styles.itemDescription}>Amanida de wakame, cogombre i mèsclum</p>
            </div>
          </div>
        </div>

        {/* Right Column - Chef Recommendations */}
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>
            RECOMANACIONS DEL CHEF
          </h2>

          <div className={styles.menuItems}>
            <div className={styles.menuItem}>
              <div className={styles.itemHeader}>
                <span className={styles.itemName}>VERDURES AMB FOIE I OU</span>
                <span className={styles.itemPrice}>12,50</span>
              </div>
              <p className={styles.itemDescription}>Verdures en tempura amb topping d&apos;ou i foie extra a la planxa</p>
            </div>

            <div className={styles.menuItem}>
              <div className={styles.itemHeader}>
                <span className={styles.itemName}>
                  <span className={styles.starIcon}>★</span>
                  BRIOCHE DE TONYINA
                </span>
                <span className={styles.itemPrice}>16</span>
              </div>
              <p className={styles.itemDescription}>Pa brioche, guacamole, tàrtar de tonyina i ceba encurtida</p>
            </div>

            <div className={styles.menuItem}>
              <div className={styles.itemHeader}>
                <span className={styles.itemName}>KINILAW DE LA LIA</span>
                <span className={styles.itemPrice}>16,50</span>
              </div>
              <p className={styles.itemDescription}>
                Llobarro, mango, alvocat, cogombre, kimchi, suc de llima, ceba i torradetes
              </p>
            </div>

            <div className={styles.menuItem}>
              <div className={styles.itemHeader}>
                <span className={styles.itemName}>BAO D&apos;ÀNEC (1U)</span>
                <span className={styles.itemPrice}>6</span>
              </div>
              <p className={styles.itemDescription}>Pa bao al vapor, ànec amb salsa hoisin i ceba tendre</p>
            </div>

            <div className={styles.menuItem}>
              <div className={styles.itemHeader}>
                <span className={styles.itemName}>FALS NIGUIRI DE GAMBA (2U)</span>
                <span className={styles.itemPrice}>12</span>
              </div>
              <p className={styles.itemDescription}>
                Croqueta de gamba vermella amb panko i cobertura de maio japo amb una gamba vermella
              </p>
            </div>

            <div className={styles.menuItem}>
              <div className={styles.itemHeader}>
                <span className={styles.itemName}>GANXOTAPA TARDOR 2024 (6U)</span>
                <span className={styles.itemPrice}>18</span>
              </div>
              <p className={styles.itemDescription}>
                Vieiras a la planxa, maio japo, ous de peix volador i ratlladura de llima
              </p>
              <p className={styles.itemNote}>(1er premi a la més original, 2on premi a la millor)</p>
            </div>
          </div>
        </div>
      </div>

      {/* Sushi Classic Section */}
      <div className={styles.fullWidthSection}>
        <h2 className={styles.sectionTitle}>
          SUSHI CLÀSSIC
        </h2>

        <div className={styles.sushiGrid}>
          {/* Tartars i Tataki */}
          <div className={styles.section}>
            <h3 className={styles.subsectionTitle}>
              TÀRTARS I TATAKI
            </h3>
            <div className={styles.menuItems}>
              <div className={styles.menuItem}>
                <div className={styles.itemHeader}>
                  <span className={styles.itemName}>TATAKI DE TONYINA</span>
                  <span className={styles.itemPrice}>18</span>
                </div>
                <p className={styles.itemDescription}>
                  Tonyina marcada ràpida a foc fort, amb ponzu, kizami i guacamole
                </p>
              </div>
              <div className={styles.menuItem}>
                <div className={styles.itemHeader}>
                  <span className={styles.itemName}>TÀRTAR DE TONYINA</span>
                  <span className={styles.itemPrice}>18</span>
                </div>
                <p className={styles.itemDescription}>
                  Tonyina marinada amb soja i anguila, guacamole, cibulet, ous de peix volador i cruixents de nori
                </p>
              </div>
              <div className={styles.menuItem}>
                <div className={styles.itemHeader}>
                  <span className={styles.itemName}>TATAKI DE SALMÓ</span>
                  <span className={styles.itemPrice}>13</span>
                </div>
                <p className={styles.itemDescription}>Salmó marcat ràpid a foc fort amb ponzu, kizami i guacamole</p>
              </div>
              <div className={styles.menuItem}>
                <div className={styles.itemHeader}>
                  <span className={styles.itemName}>TÀRTAR DE SALMÓ</span>
                  <span className={styles.itemPrice}>13</span>
                </div>
                <p className={styles.itemDescription}>
                  Salmó marinat amb soja i anguila, guacamole, ous de peix volador i cruixents de nori
                </p>
              </div>
            </div>
          </div>

          {/* Sashimi and others */}
          <div className={styles.section}>
            <h3 className={styles.subsectionTitle}>
              SASHIMI (5P)
            </h3>
            <div className={styles.simpleMenuItems}>
              <div className={styles.simpleItem}>
                <span className={styles.simpleItemName}>SASHIMI DE LLOBARRO</span>
                <span className={styles.simpleItemPrice}>12</span>
              </div>
              <div className={styles.simpleItem}>
                <span className={styles.simpleItemName}>SASHIMI DE TONYINA</span>
                <span className={styles.simpleItemPrice}>15</span>
              </div>
              <div className={styles.simpleItem}>
                <span className={styles.simpleItemName}>SASHIMI DE SALMÓ</span>
                <span className={styles.simpleItemPrice}>9</span>
              </div>
              <div className={styles.simpleItem}>
                <span className={styles.simpleItemName}>SASHIMI DE VIEIRA</span>
                <span className={styles.simpleItemPrice}>15</span>
              </div>
            </div>

            <h3 className={styles.subsectionTitle}>
              HOSOMAKI (6P)
            </h3>
            <div className={styles.simpleMenuItems}>
              <div className={styles.simpleItem}>
                <span className={styles.simpleItemName}>TONYINA</span>
                <span className={styles.simpleItemPrice}>8</span>
              </div>
              <div className={styles.simpleItem}>
                <span className={styles.simpleItemName}>SALMÓ</span>
                <span className={styles.simpleItemPrice}>6,5</span>
              </div>
              <div className={styles.simpleItem}>
                <span className={styles.simpleItemName}>ALVOCAT</span>
                <span className={styles.simpleItemPrice}>6</span>
              </div>
              <div className={styles.simpleItem}>
                <span className={styles.simpleItemName}>COGOMBRE</span>
                <span className={styles.simpleItemPrice}>6</span>
              </div>
            </div>

            <h3 className={styles.subsectionTitle}>
              NIGIRI (2P)
            </h3>
            <div className={styles.simpleMenuItems}>
              <div className={styles.simpleItem}>
                <span className={styles.simpleItemName}>TONYINA</span>
                <span className={styles.simpleItemPrice}>6,5</span>
              </div>
              <div className={styles.simpleItem}>
                <span className={styles.simpleItemName}>SALMÓ</span>
                <span className={styles.simpleItemPrice}>5</span>
              </div>
              <div className={styles.simpleItem}>
                <span className={styles.simpleItemName}>LLOBARRO</span>
                <span className={styles.simpleItemPrice}>6</span>
              </div>
              <div className={styles.simpleItem}>
                <span className={styles.simpleItemName}>VIEIRA</span>
                <span className={styles.simpleItemPrice}>6,5</span>
              </div>
              <div className={styles.simpleItem}>
                <span className={styles.simpleItemName}>BRIE, MEL I NOUS</span>
                <span className={styles.simpleItemPrice}>5,50</span>
              </div>
              <div className={styles.simpleItem}>
                <span className={styles.simpleItemName}>GAMBA VERMELLA</span>
                <span className={styles.simpleItemPrice}>10</span>
              </div>
              <div className={styles.simpleItem}>
                <span className={styles.simpleItemName}>FOIE</span>
                <span className={styles.simpleItemPrice}>8</span>
              </div>
              <div className={styles.simpleItem}>
                <span className={styles.simpleItemName}>ANGUILA</span>
                <span className={styles.simpleItemPrice}>6,5</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sushi Section */}
      <div className={styles.fullWidthSection}>
        <h2 className={styles.sectionTitle}>SUSHI</h2>

        {/* Uramakis */}
        <div className={styles.sushiSubsection}>
          <h3 className={styles.subsectionTitle}>
            URAMAKIS (8P)
          </h3>
          <div className={styles.complexGrid}>
            <div className={styles.complexItem}>
              <div className={styles.itemHeader}>
                <span className={styles.itemName}>SALMÓ</span>
                <span className={styles.itemPrice}>10</span>
              </div>
              <p className={styles.itemDescription}>Salmó, alvocat i maionesa japonesa</p>
            </div>
            <div className={styles.complexItem}>
              <div className={styles.itemHeader}>
                <span className={styles.itemName}>TONYINA</span>
                <span className={styles.itemPrice}>12</span>
              </div>
              <p className={styles.itemDescription}>Tonyina, alvocat i maionesa japonesa</p>
            </div>
            <div className={styles.complexItem}>
              <div className={styles.itemHeader}>
                <span className={styles.itemName}>DOBLE SALMÓ</span>
                <span className={styles.itemPrice}>16</span>
              </div>
              <p className={styles.itemDescription}>
                Salmó i formatge cremòs amb cobertura de salmó, vieira i maio japo
              </p>
            </div>
            <div className={styles.complexItem}>
              <div className={styles.itemHeader}>
                <span className={styles.itemName}>SPICY SALMÓN</span>
                <span className={styles.itemPrice}>11</span>
              </div>
              <p className={styles.itemDescription}>Tàrtar de salmó picant, cogombre i itogarashi</p>
            </div>
            <div className={styles.complexItem}>
              <div className={styles.itemHeader}>
                <span className={styles.itemName}>SPICY TUNA</span>
                <span className={styles.itemPrice}>13</span>
              </div>
              <p className={styles.itemDescription}>Tàrtar de tonyina picant, cogombre i itoagarashi</p>
            </div>
            <div className={styles.complexItem}>
              <div className={styles.itemHeader}>
                <span className={styles.itemName}>LLAGOSTÍ</span>
                <span className={styles.itemPrice}>13,50</span>
              </div>
              <p className={styles.itemDescription}>
                Llagostí tempura, formatge cremòs, alvocat, ceba caramel. i llima
              </p>
            </div>
            <div className={styles.complexItem}>
              <div className={styles.itemHeader}>
                <span className={styles.itemName}>FOIE</span>
                <span className={styles.itemPrice}>17,50</span>
              </div>
              <p className={styles.itemDescription}>
                Llagostí en tempura, formatge cremòs, alvocat i foie flamejat
              </p>
            </div>
            <div className={styles.complexItem}>
              <div className={styles.itemHeader}>
                <span className={styles.itemName}>KARAAGE</span>
                <span className={styles.itemPrice}>11,50</span>
              </div>
              <p className={styles.itemDescription}>Pollastre karaage, alvocat, ceba caramel. i furikake</p>
            </div>
            <div className={styles.complexItem}>
              <div className={styles.itemHeader}>
                <span className={styles.itemName}>TROPICAL</span>
                <span className={styles.itemPrice}>10</span>
              </div>
              <p className={styles.itemDescription}>Alvocat, mango i cogombre amb cobertura de wakame</p>
            </div>
            <div className={styles.complexItem}>
              <div className={styles.itemHeader}>
                <span className={styles.itemName}>ANGUILA</span>
                <span className={styles.itemPrice}>14</span>
              </div>
              <p className={styles.itemDescription}>Alvocat, anguila a la planxa i ous de peix volador</p>
            </div>
            <div className={styles.complexItem}>
              <div className={styles.itemHeader}>
                <span className={styles.itemName}>VIEIRA</span>
                <span className={styles.itemPrice}>16</span>
              </div>
              <p className={styles.itemDescription}>Vieira en tempura i cobertura d&apos;alvocat i maio de wasabi</p>
            </div>
            <div className={styles.complexItem}>
              <div className={styles.itemHeader}>
                <span className={styles.itemName}>ARRÒS NEGRE</span>
                <span className={styles.itemPrice}>14</span>
              </div>
              <p className={styles.itemDescription}>Calamar en tempura, llagostí, all i oli i cibulet</p>
            </div>
            <div className={styles.complexItem}>
              <div className={styles.itemHeader}>
                <span className={styles.itemName}>CRANC</span>
                <span className={styles.itemPrice}>13</span>
              </div>
              <p className={styles.itemDescription}>
                Cranc de closca tova, alvocat, maio japo i ous de peix volador
              </p>
            </div>
            <div className={styles.complexItem}>
              <div className={styles.itemHeader}>
                <span className={styles.itemName}>LLOBARRO</span>
                <span className={styles.itemPrice}>18</span>
              </div>
              <p className={styles.itemDescription}>
                Tàrtar de llobarro marinat amb trufa, ous de peix volador i alvocat
              </p>
            </div>
            <div className={styles.complexItem}>
              <div className={styles.itemHeader}>
                <span className={styles.itemName}>SANT ELM</span>
                <span className={styles.itemPrice}>12</span>
              </div>
              <p className={styles.itemDescription}>Llagostí en tempura, formatge cremòs i maduixa caramel.</p>
            </div>
          </div>
        </div>

        {/* Makis Calents */}
        <div className={styles.sushiSubsection}>
          <h3 className={styles.subsectionTitle}>
            MAKIS CALENTS
          </h3>
          <div className={styles.complexGrid}>
            <div className={styles.complexItem}>
              <div className={styles.itemHeader}>
                <span className={styles.itemName}>SALMÓ (8P)</span>
                <span className={styles.itemPrice}>12,50</span>
              </div>
              <p className={styles.itemDescription}>Maki de salmó en tempura recobert de tàrtar de salmó</p>
            </div>
            <div className={styles.complexItem}>
              <div className={styles.itemHeader}>
                <span className={styles.itemName}>TONYINA (8P)</span>
                <span className={styles.itemPrice}>16,50</span>
              </div>
              <p className={styles.itemDescription}>Maki de tonyina en tempura recobert de tàrtar de tonyina</p>
            </div>
            <div className={styles.complexItem}>
              <div className={styles.itemHeader}>
                <span className={styles.itemName}>ALVOCAT (8P)</span>
                <span className={styles.itemPrice}>12,50</span>
              </div>
              <p className={styles.itemDescription}>Maki d&apos;alvocat en tempura recobert de guacamole</p>
            </div>
          </div>
        </div>

        {/* Futomakis */}
        <div className={styles.sushiSubsection}>
          <h3 className={styles.subsectionTitle}>
            FUTOMAKIS (5P)
          </h3>
          <div className={styles.complexGrid}>
            <div className={styles.complexItem}>
              <div className={styles.itemHeader}>
                <span className={styles.itemName}>FUTO SALMÓ (6P)</span>
                <span className={styles.itemPrice}>11,50</span>
              </div>
              <p className={styles.itemDescription}>Futomaki de salmó, alvocat i formatge cremòs</p>
            </div>
            <div className={styles.complexItem}>
              <div className={styles.itemHeader}>
                <span className={styles.itemName}>TRES COLORS</span>
                <span className={styles.itemPrice}>15</span>
              </div>
              <p className={styles.itemDescription}>Tonyina, llobarro, salmó, wasabi kizami i ponzu</p>
            </div>
            <div className={styles.complexItem}>
              <div className={styles.itemHeader}>
                <span className={styles.itemName}>CALAMAR</span>
                <span className={styles.itemPrice}>10,50</span>
              </div>
              <p className={styles.itemDescription}>Calamar en tempura, alvocat, maio japo i ceba caramel</p>
            </div>
            <div className={styles.complexItem}>
              <div className={styles.itemHeader}>
                <span className={styles.itemName}>VEGETAL</span>
                <span className={styles.itemPrice}>10</span>
              </div>
              <p className={styles.itemDescription}>Espàrrec, mèsclum, alvocat i furikake vegetal</p>
            </div>
            <div className={styles.complexItem}>
              <div className={styles.itemHeader}>
                <span className={styles.itemName}>SPICY</span>
                <span className={styles.itemPrice}>10,50</span>
              </div>
              <p className={styles.itemDescription}>Pollastre karaage, kimchi, mèsclum i ceba cruixent</p>
            </div>
            <div className={styles.complexItem}>
              <div className={styles.itemHeader}>
                <span className={styles.itemName}>TUNA</span>
                <span className={styles.itemPrice}>12</span>
              </div>
              <p className={styles.itemDescription}>Tonyina, salsa de sèsam i mèsclum</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Note */}
      <div className={styles.footerNote}>
        <p className={styles.footerNoteMain}>
          <span className={styles.footerNoteStar}>★</span> ELS PLATS AMB AQUEST SÍMBOL SIGNIFICA QUE PODEM PREPARAR-LOS
          SENSE GLÚTEN, AVISAR AL CAMBRER I DEMANAR LA CARTA D&apos;AL·LÈRGENS
        </p>
        <p className={styles.footerNoteSmall}>EXCEPTE ANGUILA, ARRÒS NEGRE, KARAAGE I CRANC</p>
      </div>
    </div>
  )
}
