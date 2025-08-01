import CryptoJS from "crypto-js";

// biblioteca gravatar
// https://pt.gravatar.com/

export function getAvatar(email) {
  const hash = CryptoJS.MD5(email.trim().toLowerCase());
  return `https://gravatar.com/avatar/${hash}?s=40&d=identicon`;
}

// usando o picsum
// https://picsum.photos/

export function getRandomImage() {
  return `https://picsum.photos/200/300?random=${Math.random()}`;
}
