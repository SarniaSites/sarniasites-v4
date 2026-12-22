// Note: assets/og.jpg is now the castle picture, made by hand. Running this file would overwrite it.
import sharp from "sharp"; import fs from "node:fs";
const d = "M1357 405h255v247h-255zM862 641h296v246H862zM568 885h294v265H568zM1158 885h282v265h-282zM302 1072h278v246H302zM867 1180h288v273H867z";
const icon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1932 1932"><rect width="1932" height="1932" rx="300" fill="#0b0d0b"/><path fill="#fff" d="${d}"/><path fill="#35e06b" d="M862 641h296v246H862z"/></svg>`;
fs.writeFileSync("assets/favicon.svg", icon); await sharp(Buffer.from(icon.replace(' rx="300"', ""))).resize(192).png().toFile("assets/icon-192.png");
const t = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="1200" height="630" fill="#060a08" opacity=".5"/><g transform="translate(640,70) scale(.33)" fill="#fff"><path d="${d}"/><path fill="#35e06b" d="M862 641h296v246H862z"/></g><g font-family="Helvetica Neue,Arial" font-weight="700" fill="#fff" letter-spacing="-3"><text x="70" y="470" font-size="92">Websites,</text><text x="70" y="560" font-size="92">built in Guernsey</text></g><rect x="812" y="544" width="17" height="17" fill="#35e06b"/></svg>`;
await sharp("src/photos/marina.jpg").resize(1200, 630).composite([{ input: Buffer.from(t) }]).jpeg({ quality: 82 }).toFile("assets/og.jpg");
