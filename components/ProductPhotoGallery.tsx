export type CatalogPhotoProduct = {
  name: string;
  kind: string;
  note: string;
  price: number;
  image: string;
};

const WhatsAppIcon = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a9.8 9.8 0 0 0-8.4 14.9L2.3 21.7l4.9-1.3A10 10 0 1 0 12 2Z"/><path d="M8.2 7.3c.2-.4.5-.4.8-.4h.5c.2 0 .4.1.5.4l.8 2c.1.3.1.5-.1.7l-.7.8c-.2.2-.2.4-.1.6.7 1.3 1.7 2.3 3 2.9.2.1.4.1.6-.1l.9-1c.2-.2.4-.3.7-.2l2.1 1c.3.1.4.3.4.5 0 .3-.1 1.5-.8 2.1-.6.6-1.5.9-2.5.7-1.1-.2-2.6-.7-4.4-2.3-2.2-1.9-3.5-4.3-3.6-5.8 0-.8.2-1.4.6-1.9.4-.4.8-.7 1.3-.7Z"/></svg>;
const InstagramIcon = () => <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="3.5"/><circle cx="17.7" cy="6.5" r=".8" fill="currentColor" stroke="none"/></svg>;

export function ProductPhotoGallery({ products }: { products: CatalogPhotoProduct[] }) {
  return <main className="photoGalleryPage">
    <header className="photoGalleryHeader">
      <h1>Catálogo de Productos <span>MercadoTresD</span></h1>
      <div className="photoGalleryContact">
        <p>Contactar por mensaje</p>
        <div className="photoGalleryContactLinks">
          <a href="https://www.instagram.com/Mercado3dccp/" target="_blank" rel="noreferrer" aria-label="Perfil de Instagram de Mercado TresD" title="Instagram"><InstagramIcon/><span>Instagram</span></a>
          <a href="https://wa.me/56965914007?text=Hola%20Mercado%20TresD%2C%20tengo%20una%20consulta." target="_blank" rel="noreferrer" aria-label="Contactar a Mercado TresD por WhatsApp" title="WhatsApp"><WhatsAppIcon/><span>WhatsApp</span></a>
        </div>
      </div>
    </header>
    <section className="photoGalleryGrid" aria-label="Productos">
      {products.map(product => <article className="photoProduct" key={product.name}>
        <div className="photoProductImage"><img src={product.image} alt={product.name}/></div>
        <div className="photoProductCaption">
          <small>{product.kind}</small>
          <h2>{product.name}</h2>
          <p>{product.note}</p>
          <strong>${product.price.toLocaleString("es-CL")}</strong>
        </div>
      </article>)}
    </section>
  </main>;
}
