/* ============================================================
   CENTRAL IMAGE REGISTRY
   Every photographic asset is referenced by key from here so a
   single file controls all imagery. URLs are Unsplash CDN direct
   links (Unsplash License — free for commercial use). See
   docs/ASSET-REGISTER.md for source URLs, creators and licensing.
   ============================================================ */

const u = (id: string, w = 1800, q = 82) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=${q}`

export const MEDIA = {
  hero: {
    main: u('1544636331-e26879cd4d9b', 2200),
    secondary: u('1503376780353-7e6692767b70', 2000),
  },
  urus: {
    front: u('1544636331-e26879cd4d9b'),
    rear: u('1552519507-da3b142c6e3d'),
    interior: u('1583121274602-3e2820c69888'),
    wheel: u('1511919884226-fd3cad34687c'),
  },
  porsche: {
    front: u('1503376780353-7e6692767b70'),
    rear: u('1494905998402-395d579af36f'),
    interior: u('1520052205864-92d242b3a76b'),
    wheel: u('1533473359331-0135ef1b58bf'),
  },
  g63: {
    front: u('1542362567-b07e54358753'),
    rear: u('1580273916550-e323be2ae537'),
    interior: u('1494976388531-d1058494cdd8'),
    wheel: u('1511919884226-fd3cad34687c'),
  },
  rolls: {
    front: u('1610647752706-3bb12232b3ab'),
    rear: u('1552519507-da3b142c6e3d'),
    interior: u('1449965408869-eaa3f722e40d'),
    wheel: u('1533473359331-0135ef1b58bf'),
  },
  bentley: {
    front: u('1580273916550-e323be2ae537'),
    rear: u('1493238792000-8113da705763'),
    interior: u('1520052205864-92d242b3a76b'),
    wheel: u('1511919884226-fd3cad34687c'),
  },
  ferrari: {
    front: u('1552519507-da3b142c6e3d'),
    rear: u('1544636331-e26879cd4d9b'),
    interior: u('1583121274602-3e2820c69888'),
    wheel: u('1533473359331-0135ef1b58bf'),
  },
  mclaren: {
    front: u('1511919884226-fd3cad34687c'),
    rear: u('1494905998402-395d579af36f'),
    interior: u('1520052205864-92d242b3a76b'),
    wheel: u('1533473359331-0135ef1b58bf'),
  },
  aston: {
    front: u('1493238792000-8113da705763'),
    rear: u('1542362567-b07e54358753'),
    interior: u('1494976388531-d1058494cdd8'),
    wheel: u('1511919884226-fd3cad34687c'),
  },
  range: {
    front: u('1533473359331-0135ef1b58bf'),
    rear: u('1580273916550-e323be2ae537'),
    interior: u('1520052205864-92d242b3a76b'),
    wheel: u('1511919884226-fd3cad34687c'),
  },
  showroom: {
    main: u('1610647752706-3bb12232b3ab', 2000),
    detail: u('1493238792000-8113da705763', 2000),
    architecture: u('1487958449943-2429e8be8625', 2000),
  },
  studio: {
    front: u('1544636331-e26879cd4d9b', 2000),
    side: u('1552519507-da3b142c6e3d', 2000),
    rear: u('1503376780353-7e6692767b70', 2000),
    interior: u('1494976388531-d1058494cdd8', 2000),
  },
} as const

export type MediaKey = keyof typeof MEDIA
