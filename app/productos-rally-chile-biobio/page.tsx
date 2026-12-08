import { ProductPhotoGallery, type CatalogPhotoProduct } from "@/components/ProductPhotoGallery";

const products: CatalogPhotoProduct[] = [
  {name:"No molestar WRC",kind:"Accesorio para habitación",note:"15 cm · 1 día de fabricación",price:5990,image:"/productos/no-molestar-wrc.png"},
  {name:"Imán Rally Chile Biobío",kind:"Recuerdo automovilístico",note:"9 cm · 1 día de fabricación",price:4000,image:"/productos/iman-rally-chile-biobio.png"},
  {name:"Llavero Rally Chile Biobío",kind:"Accesorio automovilístico",note:"7 cm · 1 día de fabricación",price:3000,image:"/productos/llavero-rally-chile-biobio.png"},
  {name:"Llavero Toyota GR",kind:"Accesorio automovilístico",note:"8 cm · 1 día de fabricación",price:3000,image:"/productos/llavero-toyota-gr.png"},
  {name:"Llavero Skoda",kind:"Accesorio automovilístico",note:"6 cm · 1 día de fabricación",price:3000,image:"/productos/llavero-skoda.png"},
  {name:"Llavero Equipo Hyundai WRC",kind:"Accesorio automovilístico",note:"6 cm · 1 día de fabricación",price:3000,image:"/productos/llavero-equipo-hyundai-wrc.png"},
  {name:"Imán WRC",kind:"Recuerdo automovilístico",note:"9 cm · 1 día de fabricación",price:4000,image:"/productos/iman-wrc.png"},
  {name:"Llavero WRC",kind:"Accesorio automovilístico",note:"6 cm · 1 día de fabricación",price:3000,image:"/productos/llavero-wrc-malla.png"},
  {name:"Llavero Toyota GR malla",kind:"Accesorio automovilístico",note:"6 cm · 1 día de fabricación",price:3000,image:"/productos/llavero-toyota-gr-malla.png"},
  {name:"Llavero GR",kind:"Accesorio automovilístico",note:"6 cm · 1 día de fabricación",price:3000,image:"/productos/llavero-gr.png"},
];

export default function RallyProductsPage() {
  return <ProductPhotoGallery products={products}/>;
}
