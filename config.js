/* =========================================================================
   GRANBY TENNIS & PICKLEBALL CLUB — CONCEPT SITE CONFIG
   -------------------------------------------------------------------------
   Design concept prepared by The Switchboard Company.
   Every editable value lives here. The booking buttons currently open an
   in-page preview scheduler; going live means dropping in the real booking
   URL and nothing else on the site has to change.
   ========================================================================= */

window.SITE_CONFIG = {

  brand: {
    name: "Granby Tennis & Pickleball Club",
    shortName: "GTP",
    tagline: "Tennis & Pickleball in West Granby",
  },

  contact: {
    venueName: "Granby Tennis & Pickleball Club",
    address: "1 Broad Hill Rd, West Granby, CT 06090",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Granby+Tennis+&+Pickleball+Club+West+Granby+CT",
    phone: "(413) 569-8818",
    phoneHref: "tel:+14135698818",
    email: "rich@granbytennis.com",
  },

  booking: {
    court: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.granby-tennis-pickleball.example/schedule",
      title: "Book a Court",
      subtitle: "Pick a time that works. Confirmed in a couple of taps.",
      services: [{"name": "Tennis court", "meta": "60 min \u00b7 singles or doubles"}, {"name": "Pickleball court", "meta": "60 min \u00b7 up to 4"}],
      fallbackEmail: {
        to: "rich@granbytennis.com",
        subject: "Book a Court",
        body: "Hi Granby Tennis & Pickleball Club,\n\nI'd like to book. Here are my details:\n\n- Name:\n- Adult or junior:\n- Level:\n- Preferred days & times:\n\nThank you!",
      },
    },

    pickleball: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.granby-tennis-pickleball.example/schedule",
      title: "Pickleball Play",
      subtitle: "Pick a time that works. Confirmed in a couple of taps.",
      services: [{"name": "Tennis court", "meta": "60 min \u00b7 singles or doubles"}, {"name": "Pickleball court", "meta": "60 min \u00b7 up to 4"}],
      fallbackEmail: {
        to: "rich@granbytennis.com",
        subject: "Pickleball Play",
        body: "Hi,\n\nI'd like to register for Pickleball Play.\n\nThank you!",
      },
    },

    camp: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.granby-tennis-pickleball.example/schedule",
      title: "Register for Camp",
      subtitle: "Pick a time that works. Confirmed in a couple of taps.",
      services: [{"name": "Tennis court", "meta": "60 min \u00b7 singles or doubles"}, {"name": "Pickleball court", "meta": "60 min \u00b7 up to 4"}],
      fallbackEmail: {
        to: "rich@granbytennis.com",
        subject: "Register for Camp",
        body: "Hi,\n\nI'd like to register for Register for Camp.\n\nThank you!",
      },
    },

    secondary: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.granby-tennis-pickleball.example/schedule",
      title: "Come See the Club",
      subtitle: "Have a look around, meet whoever is on that day, and decide from there. No pressure either way.",
      services: [{"name": "Tennis court", "meta": "60 min \u00b7 singles or doubles"}, {"name": "Pickleball court", "meta": "60 min \u00b7 up to 4"}],
      fallbackEmail: {
        to: "rich@granbytennis.com",
        subject: "Come See the Club",
        body: "Hi Granby Tennis & Pickleball Club,\n\nI'm interested in Come See the Club.\n\nThank you!",
      },
    },
  },
};
