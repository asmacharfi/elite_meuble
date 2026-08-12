import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <header>
        <nav>
          <div className="logo">ELITE <span>MOBILI</span></div>
          <div className="nav-links">
            <Link href="#collections">Collections</Link>
            <Link href="#atelier">Atelier</Link>
            <Link href="#livraison">Livraison</Link>
            <Link href="#contact">Contact</Link>
          </div>
          <a className="nav-cta" href="https://wa.me/21629385333" target="_blank" rel="noopener noreferrer">Nous écrire</a>
        </nav>
      </header>
      <section className="hero">
        <Image src="/images/hero-bed.jpg" alt="Chambre à coucher" fill style={{ objectFit: "cover" }} priority />
        <div className="hero-content">
          <span className="eyebrow">Sfax, Tunisie — Mobilier & création sur mesure</span>
          <h1>Le mobilier pensé<br />pour votre intérieur.</h1>
          <p>Chaque pièce est conçue et fabriquée sur mesure, dans un esprit chaleureux et intemporel.</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="https://wa.me/21629385333" target="_blank" rel="noopener noreferrer">Demander un devis</a>
            <a className="btn btn-ghost" href="https://instagram.com/__elite.mobili" target="_blank" rel="noopener noreferrer">Voir sur Instagram</a>
          </div>
        </div>
      </section>
      <section className="section" id="atelier">
        <div className="wrap about">
          <div>
            <span className="label">L&apos;atelier</span>
            <h2>Un savoir-faire artisanal, pensé pour durer.</h2>
            <p>
              Fort de plus de 30 ans d&apos;expérience, Elite Mobili conçoit du mobilier sur mesure pour sublimer votre intérieur. Chaque projet part d&apos;une écoute réelle de vos besoins pour aboutir à des pièces uniques.
            </p>
            <div className="about-stats">
              <div>
                <div className="stat-num">30+</div>
                <div className="stat-label">Ans d&apos;expérience</div>
              </div>
              <div>
                <div className="stat-num">100%</div>
                <div className="stat-label">Sur mesure</div>
              </div>
              <div>
                <div className="stat-num">TN</div>
                <div className="stat-label">Livraison nationale</div>
              </div>
            </div>
          </div>
          
        </div>
      </section>
      <section className="section section-tight" id="collections">
        <div className="wrap">
          <div className="collections-head">
            <div>
              <span className="label">Collections</span>
              <h2>Des créations uniques pour chaque intérieur.</h2>
            </div>
          </div>
        </div>
        <div className="grid">
          <div className="card">
            <img src="/images/IMG_7521.jpg" alt="Chambres" />
            <div className="card-tag"><span className="cnum">01</span><h3>Chambres</h3></div>
          </div>
          <div className="card">
            <img src="/images/IMG_7523.jpg" alt="Rangements" />
            <div className="card-tag"><span className="cnum">02</span><h3>Espaces Repas</h3></div>
          </div>
          <div className="card">
            <img src="/images/IMG_7555.PNG" alt="Salons" />
            <div className="card-tag"><span className="cnum">03</span><h3>Salons</h3></div>
          </div>
        </div>
      </section>
      <div className="banner" id="livraison">
        <div className="banner-item"><span className="banner-icon">🚚</span><div><span className="bt">Livraison dans toute la Tunisie</span><span className="bs">Suivi assuré</span></div></div>
        <div className="banner-item"><span className="banner-icon">🪑</span><div><span className="bt">Fabrication sur mesure</span><span className="bs">Adapté à votre espace</span></div></div>
        <div className="banner-item"><span className="banner-icon">📍</span><div><span className="bt">Basés à Sfax</span><span className="bs">Atelier & showroom</span></div></div>
      </div>
      <section className="section" id="contact">
        <div className="wrap contact">
          <div>
            <span className="label">Contact</span>
            <h2>Un projet en tête ? Parlons-en.</h2>
            <div className="contact-list">
              <div className="contact-row"><div className="ci">📞</div><div><div className="clabel">WhatsApp</div><div className="cval"><a href="tel:+21629385333">29 385 333</a></div></div></div>
              <div className="contact-row"><div className="ci">📍</div><div><div className="clabel">Atelier</div><div className="cval">Sfax, Tunisie</div></div></div>
              <div className="contact-row"><div className="ci">✉️</div><div><div className="clabel">Instagram</div><div className="cval"><a href="https://instagram.com/__elite.mobili">@__elite.mobili</a></div></div></div>
            </div>
          </div>
        </div>
      </section>
      <footer>
        <div className="wrap">
          <div className="foot-row">
            <div className="logo">ELITE <span>MOBILI</span></div>
            <div className="foot-links"><Link href="#collections">Collections</Link><a href="tel:+21629385333">29 385 333</a></div>
          </div>
          <div className="foot-note">© 2026 Elite Mobili — Sfax.</div>
        </div>
      </footer>
    </>
  );
}
