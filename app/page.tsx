import { ProductPhotoGallery, type CatalogPhotoProduct } from "@/components/ProductPhotoGallery";

const products: CatalogPhotoProduct[] = [
  {name:"Ardilla ojos móviles",kind:"Figura interactiva",note:"10 cm de alto · 1 día de fabricación",price:9990,image:"/productos/ardilla-ojos-moviles.png"},
  {name:"Dinosaurio ojos móviles",kind:"Figura interactiva",note:"10 cm de alto · 1 día de fabricación",price:9990,image:"/productos/dinosaurio-ojos-moviles.png"},
  {name:"Exhibidor autos escala 1/43",kind:"Para coleccionistas",note:"Colores a elección · 1 día de fabricación",price:6990,image:"/productos/exhibidor-autos-escala-1-43.png"},
  {name:"Tag NFC diskette 3,5″",kind:"Tecnología útil",note:"Desde 4 cm · 1 día de fabricación",price:5990,image:"/productos/tag-nfc-diskette-3-5.png"},
  {name:"Lapicero forma de basurero",kind:"Para tu escritorio",note:"14 cm de alto · 2 días de fabricación",price:11990,image:"/productos/lapicero-forma-de-basurero.png"},
  {name:"Michael Jackson",kind:"Figura decorativa",note:"25 cm de alto · 3 días de fabricación",price:29990,image:"/productos/michael-jackson-25-cm.png"},
  {name:"Macetero Mario Bros.",kind:"Decoración para plantas",note:"12 cm de alto · Colores a elección · 1 día de fabricación",price:13990,image:"/productos/macetero-mario-bros.png"},
  {name:"Colgador de llaves Wasted",kind:"Organización para el hogar",note:"13 cm · Colores a elección · 1 día de fabricación",price:7990,image:"/productos/colgador-llaves-wasted.png"},
  {name:"Tótem banda TOOL",kind:"Decoración musical",note:"13 cm · 1 día de fabricación",price:16990,image:"/productos/totem-banda-tool.png"},
  {name:"Posavasos bandera chilena",kind:"Accesorios para el hogar",note:"6 unidades · 1 día de fabricación",price:8990,image:"/productos/posavasos-bandera-chilena.png"},
  {name:"Llavero Snoopy",kind:"Accesorio personal",note:"6 cm · 1 día de fabricación",price:3000,image:"/productos/llavero-snoopy.png"},
  {name:"Llavero Hello Kitty conejo",kind:"Accesorio personal",note:"6 cm · 1 día de fabricación",price:3000,image:"/productos/llavero-hello-kitty-conejo.png"},
  {name:"Totoro",kind:"Figura decorativa",note:"Desde 6 hasta 17 cm · 1 día de fabricación",price:5000,image:"/productos/totoro.png"},
  {name:"Snoopy",kind:"Figura decorativa",note:"Desde 6 hasta 17 cm · 1 día de fabricación",price:5000,image:"/productos/snoopy-figura.png"},
  {name:"Panda",kind:"Figura decorativa",note:"Desde 6 hasta 17 cm · 1 día de fabricación",price:5000,image:"/productos/panda.png"},
  {name:"Recipiente navideño",kind:"Decoración para el hogar",note:"15 cm",price:15000,image:"/productos/recipiente-navideno.jpg"},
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

export default function Home() {
  return <ProductPhotoGallery products={products}/>;
}
