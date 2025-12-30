const TelegramBot = require("node-telegram-bot-api");

const token = "8311689651:AAFh7mwCZ-2eCjPL9AXOJzz7wEnF6Xt7aP8";

console.log("bot oke!");

// cara bot menerima pesan
const options = {
  polling: true,
};

const sapbot = new TelegramBot(token, options);

// sapbot.on("message", (msg) => {
//   const id = msg.from.id;
//   sapbot.sendMessage(id, "halo ireng");
// });

// regex : pola atau pattern 
// jadi selama text si user yang kirim mengandung kata halo akan ke trigger
// const sayHi = /halo/ 

// kalo regex ini hanya "halo" tok sng dieksekusi 
const sayHi = /^halo$/ 
sapbot.onText(sayHi, (msg) => {
   sapbot.sendMessage(msg.from.id, "halo juga ireng")
})

// penulisan regex yang lain (format)
const prefix = "."
const gempa = new RegExp(`^${prefix}gempa$`)

// kita ambil data gempa dari bmkg 
sapbot.onText(gempa, async(msg) => {
   const BMKG_ENDPOINT = "https://data.bmkg.go.id/DataMKG/TEWS/"

   const apiCall = await fetch(BMKG_ENDPOINT + "autogempa.json")
   const {
      Infogempa: {
         gempa: {
            Jam, Magnitude, Tanggal, Wilayah, Potensi, Kedalaman, Shakemap
         }
      }
   } = await apiCall.json()
   console.log(gempa)

   const BMKGImage = BMKG_ENDPOINT + Shakemap

   const resultText = `
   Waktu: ${Tanggal} | ${Jam}
   Magnitude: ${Magnitude}
   Wilayah: ${Wilayah} SR 
   Potensi: ${Potensi}
   Kedalaman: ${Kedalaman}
   `

   sapbot.sendPhoto(msg.from.id, BMKGImage, {
      caption: resultText
   })
})