// Free Unsplash photos (Unsplash licence). `npm run images` downloads the originals, `npm run images` makes the web sizes.
// focus: where the mobile crop is centred, 0 (left) to 1 (right).
export const PHOTOS = {
  marina: ["1495657809423-db624a2298dc", 0.62], "castle-air": ["1495388470843-33cfded6eed2", 0.42], "castle-night": ["1690894354489-88547f3982a3", 0.55],
  town: ["1626212201224-c504a9bd36cb", 0.45], havelet: ["1617387382064-ff300a829f7a", 0.45], rock: ["1500582850152-416b1bf23acc", 0.42],
  lighthouse: ["1727370305684-d1dcfe63a62f", 0.36], hanois: ["1496313925749-3bb194af1acf", 0.52], cliffs: ["1500409008540-5dcacde1c32b", 0.4],
  surf: ["1496607893698-576c1eec9606", 0.3], street: ["1662431795058-d4c92f01c2af", 0.5], pools: ["1495134578450-b5950886d484", 0.5], shore: ["1496594501676-1fd9b70a89b7", 0.4],
  roofer: ["1763665814965-b5c4b3547908", 0.5], plumber: ["1676210134188-4c05dd172f89", 0.5], cafe: ["1594402919317-9e67dca0a305", 0.5], gardener: ["1637531347055-4fa8aa80c111", 0.55],
  salon: ["1706629503650-cade709d15e3", 0.5], groomer: ["1719464454959-9cf304ef4774", 0.4], phone: ["1593733925160-6f78dc0be8b6", 0.6], "phone-dark": ["1615840287214-7ff58936c4cf", 0.5], coffee: ["1670404161009-29548c027d06", 0.4],
};
// These are already in src/photos. The ones with our sites on the screens are made by tools/screens.py in SarniaSites/sarniasites-v3.
export const LOCAL = { "laptop-window": 0.6, "laptop-cafe": 0.5, "phone-path": 0.42, "phone-grass": 0.36, "desk-night": 0.55, "shop-counter": 0.5, "tablet-shop": 0.45, "castle-hero": 0.55, sunset: 0.5, "castle-day": 0.5, video: 0.5, shopfront: 0.45, beach: 0.5, joiner: 0.6, electrician: 0.5, decorator: 0.5, "coffee-table": 0.4 };
export const HEROES = ["marina", "castle-air", "hanois", "town", "havelet", "rock", "lighthouse", "castle-night", "castle-hero", "sunset", "castle-day", "tablet-shop", "shore", "cliffs", "surf", "desk-night", "laptop-window", "laptop-cafe", "beach"];
