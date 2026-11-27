/*
 * Documentos y registros oficiales del viaje, tomados de la página de la Santa Sede:
 * https://www.vatican.va/content/leo-xiv/es/travels/2026/documents/uruguay-argentina-peru-6-17novembre2026.html
 * (consultada el 27/11/2026).
 *
 * - `enlaces`: se asocian a los actos de itinerario.js por la clave "AAAA-MM-DD HH:MM" (hora local).
 *     tipo "texto" → página del acto en vatican.va (texto oficial del Papa y video)
 *     tipo "video" → registro en el canal de Vatican News en YouTube
 * - `actosExtra`: intervenciones que la Santa Sede publicó pero que no figuraban en el programa
 *   anunciado (saludos espontáneos, palabras en vuelo, el almuerzo de Florida).
 *   Las que no tienen horario oficial llevan `sinHora: true`; su `hora` sólo sirve para ordenarlas.
 * - `recursos`: materiales generales del viaje.
 */

(() => {
  const EV = "https://www.vatican.va/content/leo-xiv/es/events/event.dir.html/content/vaticanevents/es/2026/11/";
  const YT = "https://www.youtube.com/watch?v=";
  const t = (ruta) => ({ tipo: "texto", url: EV + ruta + ".html" });
  const v = (id) => ({ tipo: "video", url: YT + id });

  window.DOCUMENTOS = {
    recursos: [
      { nombre: "Multimedia del viaje", url: EV.replace(/\/$/, "") + "/6/viaggio-uruguay-argentina-peru.html" },
      { nombre: "Misal para el viaje (PDF)", url: "https://www.vatican.va/content/dam/liturgy/pdf/2026/20261106-17-messale-uruguay-argentina-peru.pdf" },
      { nombre: "Logos y lemas", url: "https://press.vatican.va/content/salastampa/es/info/2026/09/21/210926a.html" },
      { nombre: "Fotos: Uruguay", url: "https://www.vatican.va/content/photogallery/es/eventi/uruguay2026.html" },
      { nombre: "Fotos: Argentina", url: "https://www.vatican.va/content/photogallery/es/eventi/argentina2026.html" },
      { nombre: "Fotos: Perú", url: "https://www.vatican.va/content/photogallery/es/eventi/peru2026.html" }
    ],

    enlaces: {
      // Uruguay
      "2026-11-06 16:30": [v("j0sBPOzOmF4")],
      "2026-11-06 17:45": [t("6/uruguay-autorita")],
      "2026-11-06 19:10": [t("6/uruguay-vespri")],
      "2026-11-07 09:10": [v("O2uRqflWQlA")],
      "2026-11-07 10:00": [t("7/uruguay-messa-paysandu")],
      "2026-11-07 17:00": [t("7/uruguay-casavalle-montevideo")],
      "2026-11-07 18:00": [t("7/uruguay-mondo-educazione")],
      "2026-11-07 19:00": [t("7/uruguay-veglia-preghiera")],
      "2026-11-08 10:30": [t("8/uruguay-santuario")],
      "2026-11-08 15:10": [v("L8OtDlyJkoM")],
      // Argentina
      "2026-11-08 16:30": [v("WNoVaGse-tY")],
      "2026-11-08 17:00": [v("yUeY6dZj_AA")],
      "2026-11-08 17:20": [v("cx4gZZq_YqI")],
      "2026-11-08 18:30": [t("8/argentina-autorita")],
      "2026-11-09 09:15": [t("9/argentina-cottolengo-claypole")],
      "2026-11-09 11:30": [t("9/argentina-messa-buenosaires")],
      "2026-11-09 16:10": [t("9/argentina-mondo-dellavoro")],
      "2026-11-09 17:30": [t("9/argentina-religioni")],
      "2026-11-09 18:45": [t("9/argentina-vespri-buenosaires")],
      "2026-11-10 09:00": [v("vkbEncH6I3Y")],
      "2026-11-10 10:00": [t("10/argentina-messa-cordoba")],
      "2026-11-10 15:15": [t("10/argentina-chiesa-cordoba")],
      "2026-11-10 16:55": [v("1CNU4wjAwwg")],
      "2026-11-10 20:15": [t("10/argentina-veglia-giovani")],
      "2026-11-11 08:00": [t("11/argentina-penitenziario-buenosaires")],
      "2026-11-11 10:00": [t("11/argentina-messa-lujan")],
      "2026-11-11 13:30": [v("LCfQ4a6CC8c")],
      // Perú
      "2026-11-11 17:30": [v("hdXZeuTPJ_4")],
      "2026-11-11 18:15": [v("URMMk5RjR4Q")],
      "2026-11-11 19:45": [t("11/peru-autorita-lima")],
      "2026-11-12 09:30": [t("12/peru-vescovi")],
      "2026-11-12 10:20": [t("12/peru-ora-media-lima")],
      "2026-11-12 11:30": [t("12/peru-futuro")],
      "2026-11-12 18:00": [t("12/peru-veglia-lima")],
      "2026-11-13 07:40": [v("0gJMhwvoMgg")],
      "2026-11-13 09:10": [v("YDzvQYxz8sw")],
      "2026-11-13 10:30": [t("13/peru-messa-chiclayo")],
      "2026-11-13 12:40": [t("13/peru-cappella-oscarromero")],
      "2026-11-13 16:30": [t("13/peru-chiesa-chiclayo")],
      "2026-11-13 17:45": [t("13/peru-mondo-unversitario")],
      "2026-11-14 08:00": [t("14/peru-rito-incoronazione")],
      "2026-11-14 09:10": [v("shrkpuqrSgU")],
      "2026-11-14 09:50": [v("lC7363oBRdM")],
      "2026-11-14 11:00": [t("14/peru-messa-santacruzdesucchabamba")],
      "2026-11-14 13:15": [v("cocmCaAJYfU")],
      "2026-11-14 14:00": [v("KImA5C0BK_8")],
      "2026-11-14 17:30": [t("14/peru-comunita-cattolica")],
      "2026-11-15 07:50": [v("rUrEAaoodzs")],
      "2026-11-15 10:00": [v("kmHY7KGsXFg")],
      "2026-11-15 10:30": [t("15/peru-fedeli-cusco")],
      "2026-11-15 11:45": [t("15/peru-angelus")],
      "2026-11-15 13:05": [v("i2CJYes-br0&t=575s")],
      "2026-11-15 14:30": [v("dm93iFBz10c")],
      "2026-11-15 15:00": [t("15/peru-missionari")],
      "2026-11-15 16:45": [t("15/peru-messa-pucallpa")],
      "2026-11-15 19:05": [v("Fs7i74vmsWI")],
      "2026-11-15 20:20": [v("ESkiGDSHiUQ")],
      "2026-11-16 08:30": [t("16/peru-anziani")],
      "2026-11-16 10:30": [t("16/peru-messa-lima")],
      "2026-11-16 13:15": [v("SA0iO0qmJsU")]
    },

    actosExtra: [
      { fecha: "2026-11-06", hora: "15:30", tz: "-03:00", sinHora: true, sinMapa: true, pais: "VA", ciudad: "En vuelo", tipo: "prensa",
        titulo: "Palabras a los periodistas durante el vuelo a Montevideo", lugar: "Vuelo papal Roma–Montevideo", coords: [41.8003, 12.2389],
        textos: [t("6/uruguay-volo-andata")] },
      { fecha: "2026-11-08", hora: "12:40", tz: "-03:00", pais: "UY", ciudad: "Florida", tipo: "privado",
        titulo: "Almuerzo con los obispos", lugar: "Casa de Acogida «Jesús Buen Pastor»", coords: [-34.0995, -56.2142], aprox: true },
      { fecha: "2026-11-13", hora: "07:00", tz: "-05:00", sinHora: true, pais: "PE", ciudad: "Lima", tipo: "prensa",
        titulo: "Saludo desde el balcón de la Nunciatura Apostólica", lugar: "Nunciatura Apostólica", coords: [-12.0790, -77.0480], aprox: true,
        textos: [t("13/peru-nunziatura-lima")] },
      { fecha: "2026-11-15", hora: "07:20", tz: "-05:00", sinHora: true, pais: "PE", ciudad: "Chiclayo", tipo: "prensa",
        titulo: "Saludo espontáneo al salir de la residencia episcopal", lugar: "Residencia episcopal de Chiclayo", coords: [-6.7714, -79.8378], aprox: true,
        textos: [t("15/peru-casa-vescovile-chiclayo")] },
      { fecha: "2026-11-15", hora: "21:00", tz: "-05:00", sinHora: true, pais: "PE", ciudad: "Lima", tipo: "prensa",
        titulo: "Saludo espontáneo en el balcón de la Nunciatura Apostólica", lugar: "Nunciatura Apostólica", coords: [-12.0790, -77.0480], aprox: true,
        textos: [t("15/peru-lima-nunziatura")] },
      { fecha: "2026-11-16", hora: "14:30", tz: "-05:00", sinHora: true, sinMapa: true, pais: "PE", ciudad: "En vuelo", tipo: "prensa",
        titulo: "Conferencia de prensa durante el vuelo de regreso a Roma", lugar: "Vuelo papal Lima–Roma", coords: [-12.0200, -77.1120],
        textos: [t("16/peru-volo-ritorno")] }
    ]
  };
})();
