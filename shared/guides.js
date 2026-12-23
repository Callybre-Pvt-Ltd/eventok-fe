/**
 * Buying advice for each category, read by the web app, the server-made pages and llms.txt.
 * Plain JavaScript, because the functions in /api run without a build step.
 *
 * `checks` is what to settle before booking. Nothing here may promise a price, a rating or a
 * number of vendors: those come from the listings themselves.
 */
const guide = (title, description, intro, checks, faqs) => ({
  title,
  description,
  intro,
  checks,
  faqs: faqs.map(([question, answer]) => ({ question, answer })),
});

export const guides = {
  'wedding-decorations': guide(
    'Wedding decorators in India',
    'Compare wedding decorators for the mandap, stage, entrance and reception. See prices and what is included, then request your wedding date online.',
    'Wedding decoration covers the mandap, the reception stage, the entrance, seating and lighting. One decorator can do all of it, or you can book each part separately. Start with the function that matters most in your photos and plan the rest around it.',
    [
      'Which functions are covered: mehendi, haldi, sangeet, wedding, reception.',
      'Whether flowers are fresh, artificial or mixed, and who replaces wilted ones.',
      'When the team needs the venue, and whether the venue allows that.',
      'Who takes everything down, and by what time.',
    ],
    [
      [
        'How early should I book a wedding decorator?',
        'Book as soon as the date and venue are fixed. Popular muhurat dates fill months ahead, while a small home wedding can often be arranged in a few weeks.',
      ],
      [
        'What should I tell the decorator first?',
        'The date, city, venue name, indoor or outdoor, guest count and two or three photos of a look you like. That is enough for a useful answer.',
      ],
    ],
  ),
  'birthday-decorations': guide(
    'Birthday decoration at home or a venue in India',
    'Compare birthday decoration for kids and adults, with balloons, backdrops and themes. See what is included and request your date online.',
    'Birthday decoration can be a balloon arch in the living room or a full theme in a party hall. Most home setups need one clear wall and about two hours before guests arrive.',
    [
      'The size of the wall or area, in feet.',
      'Whether the name, age and theme are included or charged extra.',
      'If tape or hooks are used, and whether they mark the wall.',
      'Whether the team returns to remove the decoration.',
    ],
    [
      [
        'How long does birthday decoration at home take?',
        'A simple backdrop with balloons usually takes one to three hours. Ask the vendor to finish at least an hour before the party.',
      ],
      [
        'Can I book a surprise birthday decoration?',
        'Yes. Write it in your request, along with the time the room is free and who will open the door.',
      ],
    ],
  ),
  'anniversary-decor': guide(
    'Anniversary decoration in India',
    'Compare anniversary decoration for home, terrace and restaurant celebrations. See prices and what is included, then request your date.',
    'An anniversary setup is usually small and personal: candles, flowers, photos and a table for two, or a family dinner with a backdrop for pictures.',
    [
      'Whether the space is a bedroom, terrace, garden or hall.',
      'If printed photos are included, and by when you must send them.',
      'Whether real candles are allowed at the venue.',
      'What happens to an outdoor setup if it rains.',
    ],
    [
      [
        'What works well for a 25th or 50th anniversary?',
        'A photo wall of the years together, a stage with two chairs, and lighting that suits an evening. Silver and gold colours are the traditional choices.',
      ],
      [
        'Can decoration be arranged in a hotel room?',
        'Often, but the hotel must agree first. Ask about candles, wall tape and entry time before you send the request.',
      ],
    ],
  ),
  'baby-shower-naming': guide(
    'Baby shower and naming ceremony decoration in India',
    'Compare decoration for godh bharai, baby shower, naamkaran and cradle ceremonies. See what is included and request your date.',
    'A baby shower, godh bharai or naming ceremony needs a comfortable seat, soft colours and enough space for elders and family photos. Most are held at home during the day.',
    [
      'A proper chair with back support for the mother-to-be.',
      'Whether the cradle, swing or puja items are included.',
      'Light fragrances only, or none.',
      'Low noise and quick setup if a newborn is at home.',
    ],
    [
      [
        'What is included in naming ceremony decoration?',
        'Usually a backdrop, a decorated cradle and a name board. Listings differ, so read what is included on each service page.',
      ],
      [
        'When is a baby shower usually held?',
        'Many Indian families hold it in the seventh or ninth month, on a date chosen by the elders. Pick a time of day that suits the mother.',
      ],
    ],
  ),
  'balloon-decor': guide(
    'Balloon decoration for parties in India',
    'Compare balloon arches, walls and ceilings for birthdays, baby showers and openings. See what is included and request your date.',
    'Balloons give the most colour for the least setup time. Arches and garlands frame a photo spot, while ceiling balloons fill a plain room.',
    [
      'The number of balloons and the size of the arch.',
      'Latex or foil, and helium or air-filled.',
      'Whether the setup stands in sun, wind or air conditioning.',
      'Who clears the balloons afterwards.',
    ],
    [
      [
        'How long do balloons last?',
        'Air-filled latex balloons usually look good for a day or two indoors. Helium latex balloons float for around half a day to a day. Heat and direct sun shorten both.',
      ],
      [
        'Can balloons be used outdoors?',
        'Yes, in shade and tied to a firm frame. Ask for the setup to be finished close to the start time.',
      ],
    ],
  ),
  'floral-decor': guide(
    'Flower decoration for weddings and events in India',
    'Compare flower decoration with marigold, rose and orchid for weddings, pujas and home functions. See what is included and request your date.',
    'Flowers suit almost every Indian function, from marigold strings at a puja to a full rose stage. Seasonal, local flowers look fresher and usually cost less than imported ones.',
    [
      'Which flowers are used, and what replaces them if the market runs short.',
      'Fresh, artificial or a mix of both.',
      'The hour the flowers are put up, especially in summer.',
      'Whether garlands and petals for the ceremony are included.',
    ],
    [
      [
        'Are fresh flowers better than artificial ones?',
        'Fresh flowers have scent and texture that show up close. Artificial flowers hold through heat and long events. Many stages use artificial flowers high up and fresh ones near the couple.',
      ],
      [
        'Which flowers are used in Indian weddings?',
        'Marigold, rose, jasmine, tuberose, chrysanthemum and orchid are the most common. The choice changes with the region, season and colour theme.',
      ],
    ],
  ),
  'haldi-mehendi': guide(
    'Haldi and mehendi decoration in India',
    'Compare haldi and mehendi decoration with marigold backdrops, low seating and swings. See what is included and request your date.',
    'Haldi and mehendi are daytime functions with bright colours, low seating and lots of close family. Decoration should be cheerful, easy to clean and safe from turmeric and water.',
    [
      'Seating that can take haldi stains.',
      'Shade or a canopy if it is outdoors.',
      'Enough low stools and cushions for mehendi artists and guests.',
      'One setup for both functions, or a change in between.',
    ],
    [
      [
        'Can haldi and mehendi share one decoration?',
        'Yes, if they are on the same day or in the same place. Ask for a base in yellow and green and small changes between the two.',
      ],
      [
        'How much space does a haldi function need?',
        'A terrace, garden or living room works for close family. Keep one open area for the couple with space around it, since everyone will want to reach them.',
      ],
    ],
  ),
  'engagement-ring-ceremony': guide(
    'Engagement and ring ceremony decoration in India',
    'Compare engagement and sagai decoration with stages, ring platters and backdrops. See prices and what is included, then request your date.',
    'A ring ceremony is short and everyone watches one spot, so put the budget into the stage and its lighting. The rest of the hall can stay simple.',
    [
      'A stage wide enough for the couple and both families.',
      'Ring platter, name board and cake table: included or extra.',
      'Front lighting, so faces are clear in photos.',
      'Background music and a microphone.',
    ],
    [
      [
        'Can I hold an engagement at home?',
        'Yes. A backdrop, two chairs and good light turn a living room into a ring ceremony space for close family.',
      ],
      [
        'What should I book besides decoration?',
        'Most families add a photographer, catering and a cake. You can add them to the same cart and send all the requests together.',
      ],
    ],
  ),
  'roka-ceremony': guide(
    'Roka ceremony decoration in India',
    'Compare roka ceremony decoration for home and small venues. See what is included and request your date online.',
    'A roka is the first formal meeting of the two families, so it is usually intimate and at home. Simple flowers, comfortable seating and a clean backdrop are enough.',
    [
      'Seating for elders close to the couple.',
      'A small table for sweets, shagun and gifts.',
      'Setup that does not block the house on a normal day.',
      'Whether trays and a name board are included.',
    ],
    [
      [
        'How is a roka different from an engagement?',
        'A roka marks that both families have agreed to the match. The engagement comes later, with rings and often more guests. Some families combine the two.',
      ],
      [
        'How many people usually attend a roka?',
        'Mostly close family from both sides. Tell the vendor your guest count so the seating fits the room.',
      ],
    ],
  ),
  'stage-backdrop': guide(
    'Stage and backdrop decoration in India',
    'Compare stage and backdrop decoration for weddings, receptions, birthdays and corporate events. See sizes, prices and what is included.',
    'The stage is in almost every photo of the event. Size and light matter more than the number of props.',
    [
      'Width, depth and height, matched to the ceiling of the hall.',
      'Whether the platform, steps and carpet are included.',
      'Sofa or chairs, and how many people sit at once.',
      'Power points near the stage.',
    ],
    [
      [
        'What stage size do I need?',
        'A couple with family photos needs roughly 16 to 24 feet of width. A birthday or naming ceremony is comfortable with a backdrop of 8 to 12 feet.',
      ],
      [
        'Can a stage be set up outdoors?',
        'Yes, on level ground with a weighted or fixed frame. Ask how the backdrop is secured against wind.',
      ],
    ],
  ),
  'entrance-welcome-gate': guide(
    'Entrance and welcome gate decoration in India',
    'Compare entrance gates, walkways and welcome boards for weddings and events. See what is included and request your date.',
    'The entrance tells guests they are in the right place and sets the mood for the event. A gate, a lit path and a readable name board do most of the work.',
    [
      'Gate width, so cars or the baraat can pass if needed.',
      'Permission from the venue or housing society.',
      'Lighting for evening arrivals.',
      'Names and spelling on the welcome board, checked in writing.',
    ],
    [
      [
        'Do I need permission for an entrance gate?',
        'Inside a private venue, ask the venue. In a housing society, ask the committee. A gate on a public road needs approval from the local authority.',
      ],
      [
        'Is the welcome board included?',
        'Sometimes. Read what is included on the service page, and send the exact names in your request.',
      ],
    ],
  ),
  'lighting-ambiance': guide(
    'Event lighting services in India',
    'Compare fairy lights, uplighting and stage lighting for weddings, parties and corporate events. See what is included and request your date.',
    'Good lighting makes a plain venue look planned and keeps photos clear. Warm light flatters faces, and coloured light works best on walls and trees.',
    [
      'Which areas are lit: stage, dining, entrance, garden, building front.',
      'The power load, and whether a generator is needed.',
      'Waterproof fittings and covered cables outdoors.',
      'A technician who stays during the event.',
    ],
    [
      [
        'Will the lights work during a power cut?',
        'Only if they are on a generator or battery. Ask the venue what its backup covers and tell the vendor.',
      ],
      [
        'Can my house be lit for a wedding week?',
        'Yes. Ask for a price for the full number of days, including who fixes a string that stops working.',
      ],
    ],
  ),
  'led-neon-decor': guide(
    'LED and neon sign decoration in India',
    'Compare LED letters, neon name signs and light-up backdrops for weddings and birthdays. See what is included and request your date.',
    'A neon sign or LED letters give guests a clear photo spot. They look best on a dark or leafy background, away from strong white light.',
    [
      'Rental or purchase, since a custom name sign is often yours to keep.',
      'The exact text, spelling and colour.',
      'Time needed to make a custom sign.',
      'How it is fixed, and the distance to a power point.',
    ],
    [
      [
        'Are LED neon signs safe around children?',
        'LED signs run cool and have no glass tube, so they are safer than old neon. Keep cables and adapters out of reach.',
      ],
      [
        'How long does a custom neon sign take?',
        'It has to be made to order, so ask before you fix the plan. Ready signs such as "Happy Birthday" or "Better Together" are available sooner.',
      ],
    ],
  ),
  'theme-parties': guide(
    'Theme party decoration and planners in India',
    'Compare theme party setups for kids and adults, with matching backdrops, props and tables. See what is included and request your date.',
    'A theme works when a few things match well: the backdrop, the cake table and one activity. Pick it with the birthday child or the host, then keep to two or three colours.',
    [
      'Which items carry the theme, and which are plain.',
      'Props and costumes: included, rented or not available.',
      'The age group, so activities suit the guests.',
      'Time for printing if anything is personalised.',
    ],
    [
      [
        'Which themes are popular for kids?',
        'Jungle, space, princess, superhero, cars and unicorn setups are asked for often. A favourite story or sport works just as well.',
      ],
      [
        'Can adults have a theme party?',
        'Yes. Retro Bollywood, casino, all-white and masquerade themes suit birthdays, anniversaries and office parties.',
      ],
    ],
  ),
  'home-decoration': guide(
    'Home decoration for functions and festivals in India',
    'Compare home decoration for pujas, festivals, birthdays and family functions. See what is included and request your date.',
    'Decorating at home keeps an event personal and saves the cost of a venue. The best setups use the corners you already have and leave space to walk.',
    [
      'Photos of the room, so the vendor can plan before arriving.',
      'Lift, stairs and parking for bringing material up.',
      'Society rules on timing and noise.',
      'Furniture that has to be moved, and who moves it.',
    ],
    [
      [
        'Which home functions can be decorated?',
        'Birthdays, naming ceremonies, housewarmings, pujas, engagements and festivals such as Diwali and Ganesh Chaturthi.',
      ],
      [
        'Will decoration damage my walls?',
        'It should not. Ask for a standing frame instead of tape or nails if you have new paint or wallpaper.',
      ],
    ],
  ),
  'tent-outdoor-setup': guide(
    'Tent house and outdoor event setup in India',
    'Compare tents, shamianas, canopies and outdoor seating for weddings and functions. See what is included and request your date.',
    'A tent gives you a venue wherever there is open ground. Plan for weather, power and toilets first, and decoration after that.',
    [
      'Ground size, and whether it is level.',
      'Waterproof roof and side covers in the monsoon.',
      'Tables, chairs, carpet and fans: included or extra.',
      'Permission for the ground, and the time allowed for removal.',
    ],
    [
      [
        'How much space do I need for 100 guests?',
        'Plan roughly 1,200 to 1,500 square feet for seating and dining together. Add more for a stage, a dance floor or a buffet line.',
      ],
      [
        'Can a tent be used in the rainy season?',
        'Yes, with a waterproof roof, raised flooring and drainage. Avoid open ground when storms are forecast.',
      ],
    ],
  ),
  'venues-banquet': guide(
    'Banquet halls and event venues in India',
    'Compare banquet halls, lawns and party venues for weddings, birthdays and corporate events. See what is included and request your date.',
    'The venue decides the guest count, the timing and which vendors can work there, so it comes first. Visit at the same time of day as your event if you can.',
    [
      'Seated capacity, not only the standing number.',
      'Outside caterers and decorators: allowed or not.',
      'Parking, lift access and rooms for the family.',
      'Closing time, music rules and power backup.',
    ],
    [
      [
        'What should I ask before booking a banquet hall?',
        'Ask what the price covers, the exact hours you get, the minimum number of plates, the taxes, and what happens if you change the date.',
      ],
      [
        'Is it better to book the venue or the decorator first?',
        'The venue. Decorators, caterers and photographers all need the place and the timing before they can confirm.',
      ],
    ],
  ),
  'catering-food-counters': guide(
    'Caterers and live food counters in India',
    'Compare caterers and live food counters for weddings, birthdays and office events. See menus, prices and what is included, then request your date.',
    'Guests remember the food. Keep the menu short enough to serve hot, and add one live counter such as chaat, dosa or pasta for some fun.',
    [
      'Price per plate, and the minimum number of plates.',
      'Pure veg, Jain or separate kitchens where you need them.',
      'Serving staff, crockery, tables and water: included or extra.',
      'Clean-up, and what happens to leftover food.',
    ],
    [
      [
        'How many plates should I order?',
        'Order for confirmed guests plus a small margin of about five to ten per cent. Give the caterer the final number two or three days before.',
      ],
      [
        'Can I taste the food first?',
        'Many caterers offer a tasting for larger orders. Ask in your request.',
      ],
    ],
  ),
  'cakes-desserts': guide(
    'Custom cakes and dessert tables in India',
    'Compare custom cakes and dessert tables for birthdays, weddings and anniversaries. See what is included and request your date.',
    'A custom cake needs a photo of the design, the weight and the delivery time. For many guests, a dessert table with small pieces is easier to serve than one big cake.',
    [
      'Weight in kilos for your number of guests.',
      'Eggless, sugar-free or nut-free needs.',
      'Delivery time, and who carries a tiered cake inside.',
      'Cream or fondant, depending on heat and design.',
    ],
    [
      [
        'What cake size do I need?',
        'About one kilo serves eight to ten people. If other desserts are served, you can order a little less.',
      ],
      [
        'How early should I order a custom cake?',
        'Three to seven days is comfortable for most designs. Tiered wedding cakes need more time.',
      ],
    ],
  ),
  'dj-sound': guide(
    'DJ and sound system for events in India',
    'Compare DJs, speakers and dance floors for sangeet, weddings and parties. See what is included and request your date.',
    'A DJ who reads the crowd keeps people dancing longer than bigger speakers do. Share a short list of must-play songs and leave the rest open.',
    [
      'Speaker power for the size of the hall or lawn.',
      'Microphones for announcements and performances.',
      'Local rules on loud music at night.',
      'Lights, dance floor and extra hours: included or not.',
    ],
    [
      [
        'Until what time can loud music be played?',
        "Under India's noise rules, loudspeakers are generally not allowed outdoors between 10 pm and 6 am without special permission. Check with your venue and local police station.",
      ],
      [
        'Can a DJ play for sangeet performances?',
        'Yes. Send the edited tracks in order a few days before, and keep a copy on a pen drive.',
      ],
    ],
  ),
  'photography-videography': guide(
    'Event photographers and videographers in India',
    'Compare photographers and videographers for weddings, birthdays and corporate events. See what is included and request your date.',
    'Photos are what stays after the event. Look for a full event in the portfolio, not only the best ten pictures, and check how faces look in indoor light.',
    [
      'How many people come, and for how many hours.',
      'Edited photos, album, reels and full video: what you receive.',
      'When you receive them.',
      'Whether raw files are shared, and how long they are kept.',
    ],
    [
      [
        'What is candid photography?',
        'Pictures taken as things happen, without posing. Most families want both: candid shots for the mood and posed ones so that no relative is missed.',
      ],
      [
        'How long do edited wedding photos take?',
        'Many teams take four to eight weeks. Get the delivery date in writing before you book.',
      ],
    ],
  ),
  'photo-booth-props': guide(
    'Photo booths and props for parties in India',
    'Compare photo booths, 360 booths and props for weddings, birthdays and corporate events. See what is included and request your date.',
    'A photo booth keeps guests busy between functions and gives them something to take home. Place it near the entrance or the dance floor, not behind the food.',
    [
      'Instant prints, digital copies or both.',
      'The number of prints, and the hours of service.',
      'An attendant to help guests.',
      'Floor space and a power point.',
    ],
    [
      [
        'How much space does a photo booth need?',
        'About 8 by 8 feet for a regular booth. A 360 booth needs around 10 by 10 feet, with clear space on all sides.',
      ],
      [
        'Can the prints carry our names?',
        'Usually yes. Send the names, date and any logo in advance.',
      ],
    ],
  ),
  'return-gifts': guide(
    'Return gifts for weddings and birthdays in India',
    'Compare return gifts and favours for weddings, birthdays and naming ceremonies. See what is included and request your date.',
    'A good return gift is useful and easy to carry. Order a few extra, because the guest list always grows.',
    [
      'The minimum order quantity.',
      'Names or a logo printed, and the time that takes.',
      'Packing included or separate.',
      'A sample before the full order.',
    ],
    [
      [
        "What are good return gifts for a kids' birthday?",
        'Stationery, small games, books, bottles and plants. Avoid tiny parts for children under three.',
      ],
      [
        'How many extra gifts should I order?',
        'About five to ten per cent more than your guest count covers late additions.',
      ],
    ],
  ),
  'corporate-office-events': guide(
    'Corporate event organisers in India',
    'Compare vendors for office parties, launches, conferences and annual days. See what is included and request your date online.',
    'Corporate events need a clear schedule, tidy branding and vendors who arrive on time. Share the agenda with every vendor, so sound, food and stage work to the same clock.',
    [
      'GST invoice, and the payment terms your company needs.',
      'Logo files and brand colours, sent early.',
      'Stage, screen, microphones and a technician.',
      'Entry passes and loading times for vendors.',
    ],
    [
      [
        'What does a corporate event need?',
        'Most need a venue, a stage with sound and screen, catering, branding and photography. Smaller office parties may need only decoration and food.',
      ],
      [
        'Can an event be set up in our office?',
        'Yes. Check with building security about entry times and lift use, and choose a setup that can be removed the same evening.',
      ],
    ],
  ),
};

/** The page that answers "event organisers in India" and links to every category. */
export const organisers = guide(
  'Event organisers in India: decorators, caterers and more',
  'Find event organisers in India on EventOK. Compare decorators, caterers, photographers and venues with clear prices, then book them together online.',
  'An event organiser brings together the people who make an event happen: decorator, caterer, photographer, sound and venue. On EventOK you can see each of them with a price, choose the ones you need and send your requests together. You stay in control of the plan and the cost.',
  [
    'Fix the date, city and guest count first. Every vendor will ask for them.',
    'Set one total budget, then split it across venue, food, decoration and photos.',
    'Read what is included in each service, not only the price.',
    'Keep one spare vendor in mind for the most important service.',
    'Agree on setup time, payment and cancellation before the event.',
  ],
  [
    [
      'What does an event organiser do?',
      'They plan the event, arrange the vendors and make sure everything is ready on time. You can hire one team for all of it, or book each vendor yourself on EventOK.',
    ],
    [
      'Which events can I plan on EventOK?',
      'Weddings, engagements, haldi, mehendi, birthdays, baby showers, naming ceremonies, anniversaries, housewarmings and office events.',
    ],
    [
      'How do I book several vendors together?',
      'Use Plan My Event. Enter your occasion, city and date, pick the services and send one request. Each vendor then accepts or declines.',
    ],
    [
      'Do I pay when I send a request?',
      'No. Nothing is charged when you send a request. The vendor first confirms your date.',
    ],
    [
      'I organise events. Can I list my business?',
      'Yes. Fill in the Become a Vendor form. Our team checks it, and you can add your services after approval.',
    ],
  ],
);
