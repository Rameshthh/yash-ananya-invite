// ============================================================
//  Everything written on the invitation lives in this file.
//  Change the words between the quotes; keep the quotes and commas.
// ============================================================
const INVITE = {
  groom: "Yash",
  bride: "Ananya",
  hashtag: "#AYshHoGayi",

  door: { title: "You’re invited", hint: "Knock, knock. Tap to open" },

  blessing: "श्री सद्गुरु देवाय नमः",
  shlok: ["वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।", "निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥"],

  heavenly: "With the heavenly blessings of",
  grandparents: "Smt. Bimla Rani & Shri Hakumat Rai Wadhwa",
  hosts: "Mrs. Monica & Mr. Rajan Rai Wadhwa",
  request: "solicit your presence on the auspicious occasion of the wedding of their son",
  groomLine: "Grandson of Sdrn. Darshan & Sdr. Jagdish Singh Chhabra",
  brideLine: "D/o Mrs. Aarti Sharma & Late Mr. Kamal Sharma",

  saveTheDate: {
    title: "Save the date",
    foil: "Scratch gently",
    day: "23", month: "January 2027", weekday: "Saturday",
    countTo: "2027-01-23T14:00:00+05:30",
    today: "Today is the day!", married: "Just married",
  },

  // Plays from YouTube. start = seconds into the song (62 = 1:02).
  song: { title: "Our song", youtube: "M-dsSdYJ-cw", start: 62 },

  // ics = file in assets/cal. start/end are Delhi time, YYYYMMDDTHHMMSS.
  events: [
    {
      id: "blessings", scene: "blessings", art: "path", alt: "Yash and Ananya under a floral arch", title: "Akhand Path",
      text: ["To seek the blessings of the Almighty for the forthcoming wedding of Yash & Ananya, we cordially invite you."],
      parts: [
        { name: "Arambh, Shri Akhand Path", weekday: "Tuesday", day: "5", month: "January", time: "9 am",
          venue: "At our residence", area: "A1/183, Paschim Vihar, New Delhi",
          map: "A1/183 Paschim Vihar New Delhi", ics: "arambh", start: "20270105T090000", end: "20270105T100000" },
        { name: "Samapti, Shri Akhand Path", weekday: "Thursday", day: "7", month: "January", time: "9 am",
          venue: "At our residence", area: "A1/183, Paschim Vihar, New Delhi",
          map: "A1/183 Paschim Vihar New Delhi", ics: "samapti", start: "20270107T090000", end: "20270107T100000" },
        { name: "Shabad Kirtan & Ardaas", weekday: "Thursday", day: "7", month: "January", time: "7:30 to 8:30 pm",
          venue: "Green Lounge", area: "Mayapuri, New Delhi", after: "Followed by Guru ka Langar",
          map: "Green Lounge Banquets, C-97 Mayapuri Road, Mayapuri Phase II, Delhi 110064", ics: "kirtan",
          start: "20270107T193000", end: "20270107T213000" },
      ],
    },
    {
      id: "sagan", scene: "cocktail", art: "cocktail", alt: "Yash and Ananya dressed for the cocktail party", title: "Sagan & Cocktail",
      text: ["Monica & Rajan cordially invite you to an evening of love, laughter and celebration!",
             "Join us as we celebrate the happy couple with the traditional Sagan ceremony, followed by cocktails, music, merriment and a delightful dinner. Let the festivities begin!"],
      parts: [
        { weekday: "Sunday", day: "17", month: "January", time: "7 pm onwards",
          venue: "Kundan Farms", area: "Kapashera, New Delhi",
          map: "The Kundan by FNP Venues, Kapashera Estate Road, New Delhi", ics: "sagan", start: "20270117T190000", end: "20270117T235900" },
      ],
    },
    {
      id: "mehandi", scene: "mehandi", art: "mehndi", alt: "Yash and Ananya among marigolds at the mehndi", title: "Mehandi Shagna Di",
      text: ["Niharika & Raghav invite you to a sundowner celebration of colours, music and all things festive!",
             "Join us for an afternoon of beautiful traditions, intricate henna, joyful laughter and endless dancing as we paint the occasion with love and begin the wedding festivities in true celebratory spirit. 💚"],
      parts: [
        { weekday: "Thursday", day: "21", month: "January", time: "3 pm onwards",
          venue: "Kingdom of Iraluxe", area: "Dera Mandi, Chhatarpur, New Delhi",
          map: "Kingdom by Iraluxe, Dera Mandi, New Delhi 110074", ics: "mehandi", start: "20270121T150000", end: "20270121T210000" },
      ],
    },
    {
      id: "wedding", scene: "wedding", art: "wedding", alt: "Yash and Ananya on their wedding day", title: "The Wedding",
      text: [],
      parts: [
        { weekday: "Saturday", day: "23", month: "January", time: "2 pm onwards",
          venue: "A1/183, Paschim Vihar", area: "New Delhi",
          map: "A1/183 Paschim Vihar New Delhi", mapLabel: "Directions to Paschim Vihar", ics: "wedding",
          start: "20270123T140000", end: "20270123T235900" },
      ],
      programme: [
        ["2 pm", "Sehra Bandi", ""],
        ["4 pm", "Departure of Barat", ""],
        ["5 pm", "Barat reassembles", "at Vedas, Kapashera, Delhi"],
        ["", "Pheras", "followed by dinner"],
      ],
      second: { label: "Directions to Vedas", map: "Veda Farms & Banquets, Kapashera, New Delhi 110061" },
    },
  ],

  compliments: {
    title: "With best compliments from",
    families: ["Wadhwa Family", "Chhabra Family", "Solanki Family"],
    firms: ["Hakumat Rai & Sons", "Guruji Traders", "R.M International"],
  },
  rsvp: { title: "RSVP", phones: ["9811687610", "9873187610"] },

  closing: ["Two families, one celebration.", "Come, bless the beginning of forever."],
};
