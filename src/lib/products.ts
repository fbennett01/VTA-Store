import { Product } from "./types";

export const PRODUCTS: Product[] = [
  {
    id: "vta-hoodie",
    name: "VTA Hoodie",
    type: "hoodie",
    price: 68,
    tag: "Fleece",
    art: "monogram",
    blurb: "The signature. Heavyweight black fleece, white VTA arrow on the chest.",
    long: "The signature Ventura Forward fleece. Built in a limited run using our signature chevron arrow embroidered in bright white on premium heavyweight black fleece. Features a double-lined hood, thick ribbing, and a relaxed, broken-in fit.",
    sizes: ["S", "M", "L", "XL", "2XL"],
    unavailable: [],
    care: "400gsm cotton/poly fleece · embroidered chest mark · printed and finished in Ventura County.",
    colorways: [
      { name: "Black", garment: "#141414", ink: "#FFFFFF", image: "/vta_hoodie.jpeg" }
    ]
  },
  {
    id: "vta-tee",
    name: "VTA Tee",
    type: "tee",
    price: 32,
    tag: "Tee",
    art: "monogram",
    blurb: "The everyday black tee, carrying the VTA arrow. Wears in, never out.",
    long: "The daily driver. Constructed from 6.5oz ringspun cotton that gets softer with every wash. Printed with our signature chevrons in clean white water-based ink.",
    sizes: ["S", "M", "L", "XL", "2XL"],
    unavailable: [],
    care: "6.5oz ringspun cotton · water-based discharge screen print · printed locally.",
    colorways: [
      { name: "Black", garment: "#141414", ink: "#FFFFFF", image: "/vta_tee.jpeg" }
    ]
  },
  {
    id: "vta-cap",
    name: "VTA Cap",
    type: "cap",
    price: 34,
    tag: "Headwear",
    art: "monogram",
    blurb: "Six-panel black baseball cap, VTA arrow embroidered up front.",
    long: "Low-profile, unstructured, and pre-washed for that broken-in feel from day one. Features a high-stitch-count white arrow embroidery on the front and an adjustable strap with a brass clasp.",
    sizes: ["OS"],
    unavailable: [],
    care: "100% washed cotton twill · unstructured 6-panel · brass strap buckle.",
    colorways: [
      { name: "Black", garment: "#141414", ink: "#FFFFFF", image: "/vta_cap.jpeg" }
    ]
  },
  {
    id: "stoke-tee",
    name: "Share the Stoke Tee",
    type: "tee",
    price: 32,
    tag: "Tee",
    art: "stoke",
    blurb: "Soft sand cotton. Three words that run this town.",
    long: "Straight off the podcast. 'Sharing the Stoke' printed in navy italic Caslon over a two-line swell on a soft sand-colored heavyweight cotton tee.",
    sizes: ["S", "M", "L", "XL", "2XL"],
    unavailable: [],
    care: "6.5oz ringspun cotton · water-based screen print · printed locally.",
    colorways: [
      { name: "Sand", garment: "#E7DDCE", ink: "#0B438D", image: "/share_the_stoke_tee.jpeg" }
    ]
  },
  {
    id: "805-tee",
    name: "The 805 Tee",
    type: "tee",
    price: 34,
    tag: "Tee",
    art: "o805",
    blurb: "Vintage white. Sunset, coastline, and the only code that matters.",
    long: "The 805 utility print. Standard vintage white tee with the 805 block letters and sunset lines, custom colored in high-resolution detail. Lightweight, soft, and true to size.",
    sizes: ["S", "M", "L", "XL", "2XL"],
    unavailable: [],
    care: "5.5oz ringspun organic cotton · multi-color print · printed locally.",
    colorways: [
      { name: "Vintage White", garment: "#F6F3EC", ink: "#0B438D", image: "/the_805_tee.jpeg" }
    ]
  },
  {
    id: "forward-crew",
    name: "Keep Moving Forward Crew",
    type: "hoodie",
    price: 68,
    tag: "Fleece",
    art: "wordmark",
    blurb: "Navy crewneck, civic-pride print. For the long game.",
    long: "Our classic crewneck sweatshirt in deep Pacific navy. Features the full 'Keep Moving Forward' wordmark printed in clean white ink across the chest. Built to outlast the trend.",
    sizes: ["S", "M", "L", "XL", "2XL"],
    unavailable: [],
    care: "380gsm cotton/poly fleece · ribbed collar and cuffs · relaxed fit.",
    colorways: [
      { name: "Navy", garment: "#0B438D", ink: "#FFFFFF", image: "/keep_moving_forward_crew.jpeg" }
    ]
  },
  {
    id: "wordmark-tote",
    name: "Lined Sunset Tote",
    type: "tote",
    price: 26,
    tag: "Accessory",
    art: "coords",
    blurb: "Heavy natural canvas. Farmers-market ready, planet-friendly.",
    long: "Thick 12oz natural canvas tote featuring our coordinates and the lined sunset wordmark. Built with reinforced web handles and an interior slip pocket to hold your keys and wallet.",
    sizes: ["OS"],
    unavailable: [],
    care: "12oz heavy natural cotton canvas · reinforced stitching · 20\" handles.",
    colorways: [
      { name: "Natural", garment: "#E9DFC8", ink: "#0B438D", image: "/lined_sunset_tote.jpeg" }
    ]
  },
  {
    id: "vta-beanie",
    name: "VTA Beanie",
    type: "beanie",
    price: 30,
    tag: "Headwear",
    art: "monogram",
    blurb: "Black cuffed knit, embroidered VTA arrow. Foggy-morning standard.",
    long: "Our cuffed fine-gauge knit beanie in solid black. Features a white VTA arrow embroidered directly onto the cuff. Your go-to for foggy coastal mornings.",
    sizes: ["OS"],
    unavailable: [],
    care: "100% fine-gauge acrylic knit · embroidered cuff mark · one size fits most.",
    colorways: [
      { name: "Black", garment: "#141414", ink: "#FFFFFF", image: "/vta_beanie.jpeg" }
    ]
  },
  {
    id: "vta-stickers",
    name: "VTA Sticker Pack",
    type: "sticker",
    price: 8,
    tag: "Accessory",
    art: "monogram",
    blurb: "Five die-cut weatherproof stickers. Slap 'em on everything.",
    long: "Five die-cut weatherproof vinyl stickers featuring our signature marks: the monogram, stoke wave, 805 block, wordmark, and the keep moving forward crest. Safe for water bottles and bumpers alike.",
    sizes: ["SET"],
    unavailable: [],
    care: "5 die-cut weatherproof vinyl stickers · UV-resistant + dishwasher safe.",
    colorways: [
      { name: "Multi", garment: "#F6F3EC", ink: "#0B438D", image: "/vta_sticker_pack.jpeg" }
    ]
  }
];

export async function getProducts(): Promise<Product[]> {
  return Promise.resolve(PRODUCTS);
}
