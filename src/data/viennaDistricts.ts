export interface ViennaDistrict {
  number: number;
  postcode: string;
  name: string;
  slug: string;
  zone: 'Historic Center' | 'Inner Ring (2–9)' | 'Outer Gürtel & South' | 'Leafy West' | 'Across the Danube';
  rent1Bed: string;
  rent2Bed: string;
  transit: string;
  bestFor: string;
  vibe: string;
  highlights: string[];
  tradeoffs: string[];
  meldeamtTip: string;
}

export const VIENNA_DISTRICTS: ViennaDistrict[] = [
  {
    number: 1, postcode: '1010', name: 'Innere Stadt', slug: '1010-innere-stadt',
    zone: 'Historic Center', rent1Bed: '€1,550–€2,400', rent2Bed: '€2,400–€4,200',
    transit: 'U1, U2, U3, U4 (Stephansplatz, Karlsplatz, Schwedenplatz, Schottenring) + Ring trams 1, 2, D, 71',
    bestFor: 'Senior executives, diplomats, and short-term corporate relocations prioritizing walkability.',
    vibe: 'UNESCO historic core packed with imperial architecture, museums, ministries, law firms, and pedestrian plazas.',
    highlights: ['Unmatched central transit hub reaching every Vienna line in minutes', 'Walkable access to Stephansdom, Hofburg, State Opera, and Stadtpark', 'High concentration of international law, banking, and diplomatic offices'],
    tradeoffs: ['Highest rents per square meter in Austria and very scarce long-term residential inventory', 'Heavy tourist foot traffic and limited everyday budget supermarkets compared to outer districts'],
    meldeamtTip: 'You can book your Vienna MA 62 Meldeservice appointment at the 1./8. district office (Wipplingerstraße 8) or any other Vienna district with earlier slots.'
  },
  {
    number: 2, postcode: '1020', name: 'Leopoldstadt', slug: '1020-leopoldstadt',
    zone: 'Inner Ring (2–9)', rent1Bed: '€1,050–€1,480', rent2Bed: '€1,500–€2,200',
    transit: 'U1, U2 (Praterstern, Taborstraße, Messe-Prater, Vorgartenstraße), S-Bahn hub at Praterstern, Tram 2 & O',
    bestFor: 'Expat couples, young professionals, UN/VIC commuters (U1 direct), and runners/cyclists.',
    vibe: 'Dynamic island between the Danube Canal and the Danube, combining Karmeliterviertel cafes, Augarten, and the vast green Prater.',
    highlights: ['Direct 8–10 minute U1 commute to both Stephansplatz and VIC / UN City (Kaisermühlen)', 'Massive green space: Prater Hauptallee, Augarten, and Danube Canal paths', 'Strong mix of renovated Altbau (Karmeliterviertel) and modern Neubau (Nordbahnviertel)'],
    tradeoffs: ['Praterstern station area feels busy late at night', 'Popular Karmeliterviertel flats receive dozens of inquiries within hours'],
    meldeamtTip: 'District office (Magistratisches Bezirksamt 2) is on Karmelitergasse 9 — easily reached from U2 Taborstraße.'
  },
  {
    number: 3, postcode: '1030', name: 'Landstraße', slug: '1030-landstrasse',
    zone: 'Inner Ring (2–9)', rent1Bed: '€1,020–€1,420', rent2Bed: '€1,480–€2,150',
    transit: 'U3, U4 (Landstraße/Wien Mitte, Rochusmarkt, Kardinal-Nagl-Platz), CAT & S7 airport rail, Tram O & 71',
    bestFor: 'Frequent flyers, diplomats, corporate professionals, and expat families wanting calm central streets.',
    vibe: 'Polished, embassy-lined residential district anchored by Belvedere Palace, Stadtpark, Rochusmarkt, and direct airport rail at Wien Mitte.',
    highlights: ['Fastest airport link in Vienna via S7 / City Airport Train directly from Wien Mitte', 'Belvedere gardens, Botanical Garden, and Stadtpark within walking distance', 'Abundant everyday shopping around Landstraßer Hauptstraße and Rochusmarkt'],
    tradeoffs: ['Less late-night nightlife buzz than the 6th or 7th districts', 'New developments around Erdberg/St. Marx feel noticeably more corporate than inner 1030'],
    meldeamtTip: 'MA 62 Meldeservice 3. Bezirk is at Karl-Borromäus-Platz 3 (near U3 Rochusmarkt).'
  },
  {
    number: 4, postcode: '1040', name: 'Wieden', slug: '1040-wieden',
    zone: 'Inner Ring (2–9)', rent1Bed: '€1,150–€1,580', rent2Bed: '€1,650–€2,450',
    transit: 'U1, U2, U4 (Karlsplatz, Taubstummengasse, Südtiroler Platz/Hauptbahnhof), Tram 1, 62, Badner Bahn',
    bestFor: 'Professionals, TU Wien academics, and expats who want village-like charm right next to the 1st district.',
    vibe: 'Compact, refined inner district known for Freihausviertel boutiques, Naschmarkt border, Karlskirche, and independent bistros.',
    highlights: ['Walkable to the 1st district, Karlsplatz, Naschmarkt, and Vienna Central Station (Hauptbahnhof)', 'Quiet, architectural Altbau streets in Freihausviertel and around Argentinierstraße', 'Strong local food scene and specialty coffee culture'],
    tradeoffs: ['Small geographic footprint means fewer rental listings and competitive pricing', 'Limited large park space inside the district itself (Belvedere and Stadtpark are adjacent)'],
    meldeamtTip: 'Shared MA 62 Bezirksamt 4./5. Bezirk sits conveniently on Rechte Wienzeile 105.'
  },
  {
    number: 5, postcode: '1050', name: 'Margareten', slug: '1050-margareten',
    zone: 'Inner Ring (2–9)', rent1Bed: '€940–€1,280', rent2Bed: '€1,350–€1,900',
    transit: 'U4 (Pilgramgasse, Margaretengürtel), future U2xU5 interchange at Pilgramgasse, Buses 12A, 13A, 14A, 59A',
    bestFor: 'Young professionals and creatives seeking inner-district living at a lower price than 1040/1060/1070.',
    vibe: 'Dense, lively inner-Gürtel neighborhood centered around Margaretenplatz, Schlossquadrat, and multicultural Reinprechtsdorfer Straße.',
    highlights: ['Typically 12–18% cheaper than neighboring Wieden (4th) and Mariahilf (6th)', 'Great dining around Margaretenplatz and Pilgramgasse', 'Upcoming U2 extension is steadily boosting central connectivity'],
    tradeoffs: ['Ongoing U2/U5 construction works around Pilgramgasse & Matzleinsdorfer Platz', 'Very little green space inside the district; streets can feel densely built'],
    meldeamtTip: 'Magistratisches Bezirksamt 4./5. Bezirk on Rechte Wienzeile 105 handles Meldezettel registrations for 1050.'
  },
  {
    number: 6, postcode: '1060', name: 'Mariahilf', slug: '1060-mariahilf',
    zone: 'Inner Ring (2–9)', rent1Bed: '€1,100–€1,520', rent2Bed: '€1,600–€2,350',
    transit: 'U3, U4, U6 (Neubaugasse, Zieglergasse, Kettenbrückengasse, Westbahnhof, Gumpendorfer Straße), Bus 13A, 57A',
    bestFor: 'Urban expats, designers, and couples who love shopping, dining, and nightlife on foot.',
    vibe: 'Energetic inner district spanning Mariahilfer Straße (Austria’s main shopping street), Naschmarkt, and trendy Gumpendorfer Straße.',
    highlights: ['Everything from MuseumsQuartier to Naschmarkt is a 5–10 minute walk', 'Lively cafe, bar, and LGBTQ+-friendly cultural scene along Gumpendorfer Straße', 'Direct U3 and U4 lines cover east-west commutes effortlessly'],
    tradeoffs: ['High rent per square meter and street noise near Mariahilfer Straße or the Gürtel', 'Few quiet parks or playgrounds for families with small children'],
    meldeamtTip: 'Bezirksamt 6./7. Bezirk is located on Hermanngasse 24–26 (short walk from U3 Neubaugasse).'
  },
  {
    number: 7, postcode: '1070', name: 'Neubau', slug: '1070-neubau',
    zone: 'Inner Ring (2–9)', rent1Bed: '€1,180–€1,620', rent2Bed: '€1,700–€2,500',
    transit: 'U2, U3, U6 (Volkstheater, Neubaugasse, Burggasse-Stadthalle, Westbahnhof), Trams 49, 5, Bus 13A',
    bestFor: 'Tech & creative workers, startup founders, and international expats who prioritize neighborhood culture.',
    vibe: 'Vienna’s creative capital — cobblestoned Spittelberg, MuseumsQuartier, indie bookshops, specialty coffee roasters, and vegan/international dining.',
    highlights: ['Highest concentration of English-friendly cafes, coworking spaces, and boutiques in Vienna', 'Beautiful Altbau stock around Spittelberg, Lindengasse, and Kirchengasse', 'Walkable to the 1st district and Museum Quarter'],
    tradeoffs: ['Among Vienna’s most expensive non-1st districts with intense competition for flats', 'Dense urban layout with modest green space (Weghuberpark and MQ courtyards)'],
    meldeamtTip: 'MA 62 Meldeservice for 1070 is located at Hermanngasse 24–26 inside the 7th district.'
  },
  {
    number: 8, postcode: '1080', name: 'Josefstadt', slug: '1080-josefstadt',
    zone: 'Inner Ring (2–9)', rent1Bed: '€1,150–€1,580', rent2Bed: '€1,680–€2,420',
    transit: 'U2 (Rathaus), U6 (Josefstädter Straße, Thaliastraße), Trams 2, 5, 33, 43, 44, Bus 13A',
    bestFor: 'Academics, theatre-goers, families, and professionals seeking peaceful, upscale inner-city elegance.',
    vibe: 'Vienna’s smallest district by area — intimate, cultured, leafy residential streets with classic Viennese cafes and Theater in der Josefstadt.',
    highlights: ['Calm, safe village feel literally minutes from Rathaus and University of Vienna', 'Classic Altbau architecture with independent bakeries and bookshops on Josefstädter Straße', 'High livability for couples and young families who still want inner-ring walkability'],
    tradeoffs: ['Very small rental supply pushes prices up quickly', 'Relies heavily on trams and U2/U6 edges rather than a central U-Bahn through the middle'],
    meldeamtTip: '1080 shares MA 62 Bezirksamt 1./8. at Wipplingerstraße 8 (1st district), easily reached via Tram 2.'
  },
  {
    number: 9, postcode: '1090', name: 'Alsergrund', slug: '1090-alsergrund',
    zone: 'Inner Ring (2–9)', rent1Bed: '€1,060–€1,460', rent2Bed: '€1,520–€2,220',
    transit: 'U4, U6 (Schottenring, Roßauer Lände, Friedensbrücke, Spittelau, Michelbeuern-AKH), Franz-Josefs-Bahnhof, Trams D, 37, 38, 40, 41, 42',
    bestFor: 'Medical professionals (AKH), university students/faculty, and expats who love classic Parisian-style quarters.',
    vibe: 'Intellectual university and hospital district home to Servitenviertel (“Little Paris”), Freud Museum, Liechtenstein Palace, and AKH.',
    highlights: ['Servitenviertel offers one of Vienna’s most charming walkable cafe/bistro quarters', 'Direct access to University of Vienna, Medical University (AKH), and Danube Canal running paths', 'Strong tram network plus U4 and U6 hubs'],
    tradeoffs: ['Währinger Gürtel and Spittelau edges are busy and noisy', 'Servitenviertel commands a noticeable premium over the rest of 1090'],
    meldeamtTip: 'Bezirksamt 9. Bezirk is on Währinger Straße 43 (next to Tram 40/41/42).'
  },
  {
    number: 10, postcode: '1100', name: 'Favoriten', slug: '1100-favoriten',
    zone: 'Outer Gürtel & South', rent1Bed: '€790–€1,120', rent2Bed: '€1,150–€1,650',
    transit: 'U1 (Keplerplatz, Reumannplatz, Troststraße, Altes Landgut, Oberlaa), Wien Hauptbahnhof (Railjet & S-Bahn), Trams D, O, 11',
    bestFor: 'Value-focused commuters, Hauptbahnhof/Sonnwendviertel newcomers, and families wanting modern Neubau flats.',
    vibe: 'Vienna’s most populous and multicultural district — ranging from sleek new Sonnwendviertel next to Hauptbahnhof to traditional Oberlaa thermal springs.',
    highlights: ['Modern energy-efficient Neubau apartments in Sonnwendviertel & Quartier Belvedere with Helmut-Zilk-Park', 'Direct U1 spine reaches Stephansplatz in 8–12 minutes', 'Significantly lower rents and affordable international groceries around Viktor-Adler-Markt'],
    tradeoffs: ['Micro-location matters dramatically: Sonnwendviertel feels completely different from older sections near Reumannplatz', 'Busy urban atmosphere around Favoritenstraße'],
    meldeamtTip: 'MA 62 Meldeservice 10. Bezirk is at Laxenburger Straße 43–47 (near U1 Keplerplatz).'
  },
  {
    number: 11, postcode: '1110', name: 'Simmering', slug: '1110-simmering',
    zone: 'Outer Gürtel & South', rent1Bed: '€760–€1,040', rent2Bed: '€1,100–€1,520',
    transit: 'U3 (Gasometer, Zippererstraße, Enkplatz, Simmering), S7 airport train & S80, Tram 11 & 71',
    bestFor: 'Budget-conscious renters, airport workers, and students looking for fast U3 access at lower rents.',
    vibe: 'Down-to-earth working-class and residential district known for the historic Gasometer towers, Zentralfriedhof, and market-garden green belts.',
    highlights: ['Among Vienna’s most affordable rents with direct U3 subway into Stephansplatz in 12–15 minutes', 'Fast S7 rail link directly to Vienna International Airport (VIE)', 'Spacious newer residential blocks and easy access to Danube recreation'],
    tradeoffs: ['Limited international dining, nightlife, or English-speaking expat scene', 'Industrial zones near the eastern edge feel functional rather than picturesque'],
    meldeamtTip: 'Bezirksamt 11. Bezirk sits right by U3 Enkplatz (Enkplatz 2).'
  },
  {
    number: 12, postcode: '1120', name: 'Meidling', slug: '1120-meidling',
    zone: 'Outer Gürtel & South', rent1Bed: '€840–€1,150', rent2Bed: '€1,220–€1,720',
    transit: 'U4, U6 (Längenfeldgasse, Meidling Hauptstraße, Niederhofstraße, Philadelphiabrücke), Bahnhof Meidling (major Railjet/S-Bahn hub)',
    bestFor: 'Commuters traveling across Austria, value-conscious expats, and couples wanting fast U4/U6 access.',
    vibe: 'Practical, steadily gentrifying residential district bridging Schönbrunn Park, Meidlinger Markt, and Vienna’s second-busiest rail hub.',
    highlights: ['Bahnhof Meidling connects Railjet, S-Bahn, U6, and regional buses seamlessly', 'Meidlinger Markt has grown into a beloved neighborhood food & wine spot', 'Walking distance to Schönbrunn Palace gardens from northern 1120'],
    tradeoffs: ['Noticeable street traffic along the Gürtel and Altmannsdorfer Straße', 'Less architectural polish than inner-ring districts, though value is strong'],
    meldeamtTip: 'MA 62 Meldeservice 12. Bezirk is on Schönbrunner Straße 259 (steps from U4 Meidling Hauptstraße).'
  },
  {
    number: 13, postcode: '1130', name: 'Hietzing', slug: '1130-hietzing',
    zone: 'Leafy West', rent1Bed: '€1,050–€1,480', rent2Bed: '€1,580–€2,350',
    transit: 'U4 (Schönbrunn, Hietzing, Braunschweiggasse, Unter St. Veit, Ober St. Veit), Trams 10, 60, 62',
    bestFor: 'Families, diplomats, and nature-focused expats seeking stately villas, top schools, and Lainzer Tiergarten.',
    vibe: 'Prestigious, tranquil green district encompassing Schönbrunn Palace, historic villa quarters, and the vast Lainzer Tiergarten wildlife forest.',
    highlights: ['Unrivaled green space: Schönbrunn Park plus 2,450 hectares of Lainzer Tiergarten forest', 'Exceptionally quiet, safe, family-friendly streets with classic Viennese villas', 'Direct U4 line reaches Karlsplatz in 12–16 minutes'],
    tradeoffs: ['Very quiet after 21:00 with minimal nightlife or late-night dining', 'Higher rents for modern apartments and family-sized flats'],
    meldeamtTip: 'Bezirksamt 13./14. Bezirk is on Hietzinger Kai 1–3 right beside U4 Hietzing.'
  },
  {
    number: 14, postcode: '1140', name: 'Penzing', slug: '1140-penzing',
    zone: 'Leafy West', rent1Bed: '€860–€1,180', rent2Bed: '€1,250–€1,780',
    transit: 'U3 (Hütteldorfer Straße, Kendlerstraße), U4 (Hütteldorf, Ober St. Veit border), S45 & Westbahn trains at Hütteldorf, Trams 49 & 52',
    bestFor: 'Families, hikers, and commuters wanting Wienerwald forest access at better value than Hietzing.',
    vibe: 'Long western district stretching from urban Breitensee out into the wooded Wienerwald hills and Steinhofgründe.',
    highlights: ['Immediate access to Vienna Woods (Wienerwald) trails, Steinhofgründe, and Dehnepark', 'Strong value compared to neighboring 13th and 19th districts', 'Fast Westbahn/S-Bahn and U4/U3 connections into central Vienna'],
    tradeoffs: ['Outer parts like Hadersdorf or Weidlingau require 30–40 minutes to reach Stephansplatz', 'Mixed urban-suburban streetscapes depending on how far west you live'],
    meldeamtTip: 'Residents of 1140 share MA 62 Bezirksamt 13./14. at Hietzinger Kai 1–3 (U4 Hietzing).'
  },
  {
    number: 15, postcode: '1150', name: 'Rudolfsheim-Fünfhaus', slug: '1150-rudolfsheim-fuenfhaus',
    zone: 'Outer Gürtel & South', rent1Bed: '€840–€1,160', rent2Bed: '€1,220–€1,720',
    transit: 'U3, U4, U6 (Westbahnhof, Schweglerstraße, Johnstraße, Längenfeldgasse), Trams 6, 9, 18, 49, 52, 60',
    bestFor: 'Students, young creatives, and budget-minded expats who want to live next door to 1060/1070.',
    vibe: 'Up-and-coming, diverse inner-west district anchored by Westbahnhof, creative Nibelungenviertel, and Schwendermarkt.',
    highlights: ['Directly borders Mariahilf (6th) and Neubau (7th) for 20–25% lower rent', 'Nibelungenviertel and Schwendermarkt feature thriving cafes, galleries, and bakeries', 'Superb U3, U4, and U6 transit links plus Westbahn rail from Westbahnhof'],
    tradeoffs: ['Immediate Gürtel and Westbahnhof surroundings can be loud and gritty', 'Limited green space inside 1150 (Auer-Welsbach-Park and Schönbrunn sit on the southern edge)'],
    meldeamtTip: 'Bezirksamt 15. Bezirk is located at Gasgasse 8–10, a 4-minute walk from Westbahnhof.'
  },
  {
    number: 16, postcode: '1160', name: 'Ottakring', slug: '1160-ottakring',
    zone: 'Outer Gürtel & South', rent1Bed: '€860–€1,190', rent2Bed: '€1,260–€1,790',
    transit: 'U3 (Ottakring), U6 (Thaliastraße, Josefstädter Straße), S45, Trams 2, 10, 44, 46',
    bestFor: 'Young professionals, students, and food lovers wanting vibrant Brunnenmarkt energy or hillside Wilhelminenberg calm.',
    vibe: 'Two-sided district: lively, multicultural Brunnenmarkt & Yppenplatz near the Gürtel, rising into vineyard-lined Wilhelminenberg hills in the west.',
    highlights: ['Yppenplatz & Brunnenmarkt form Vienna’s liveliest street-market and outdoor cafe scene', 'Direct U3 terminus plus Tram 2/46 for easy central commutes', 'Western 1160 offers panoramic city views and Wienerwald trails around Schloss Wilhelminenberg'],
    tradeoffs: ['Busy, densely populated blocks along Thaliastraße and the Gürtel', 'Parking is tight and inner-1160 summers can feel warm'],
    meldeamtTip: 'MA 62 Meldeservice 16. Bezirk sits on Richard-Wagner-Platz 19 (near U6 Thaliastraße / Tram 46).'
  },
  {
    number: 17, postcode: '1170', name: 'Hernals', slug: '1170-hernals',
    zone: 'Leafy West', rent1Bed: '€880–€1,220', rent2Bed: '€1,300–€1,850',
    transit: 'S45 (Hernals), U6 border (Alser Straße), Trams 43, 44, 2, 9, future U5 Elterleinplatz',
    bestFor: 'Couples, runners, and families seeking green western hills at a gentler price than Währing or Döbling.',
    vibe: 'Authentic Viennese residential district stretching from Kalvarienberg and Elterleinplatz out to Neuwaldegg’s Schwarzenbergpark forests.',
    highlights: ['Schwarzenbergpark & Neuwaldegg offer immediate forest hiking and wine taverns (Heurige)', 'Upcoming U5 metro station at Elterleinplatz will sharply upgrade transit speed', 'Better rent value than neighboring 18th and 19th districts with authentic neighborhood feel'],
    tradeoffs: ['Currently relies primarily on Tram 43 (which can get crowded at rush hour) until U5 opens', 'Inner Hernals near the Gürtel is noticeably denser than leafy Dornbach/Neuwaldegg'],
    meldeamtTip: 'Bezirksamt 17. Bezirk is conveniently located at Elterleinplatz 14 (Tram 43 / 9).'
  },
  {
    number: 18, postcode: '1180', name: 'Währing', slug: '1180-waehring',
    zone: 'Leafy West', rent1Bed: '€1,020–€1,420', rent2Bed: '€1,500–€2,200',
    transit: 'U6 (Währinger Straße-Volksoper, Michelbeuern), S45 (Gersthof), Trams 40, 41, 42, 9',
    bestFor: 'Expat families, BOKU academics, and professionals wanting leafy parks, markets, and quiet elegance.',
    vibe: 'Beloved bourgeois residential district famous for Kutschkermarkt, Türkenschanzpark, Cottageviertel villas, and top public schools.',
    highlights: ['Türkenschanzpark and Pötzleinsdorfer Schlosspark are among Vienna’s finest parks', 'Kutschkermarkt Saturday farmers’ market and family-friendly cafes along Währinger Straße', 'Very safe, green, and calm while staying 15 minutes from Schottentor by tram'],
    tradeoffs: ['High demand from families keeps 2- and 3-bedroom rents elevated', 'No U-Bahn line cuts directly through western 1180 (relies on Trams 40/41 and S45)'],
    meldeamtTip: 'MA 62 Meldeservice 18. Bezirk is on Martinstraße 100 (near Kutschkermarkt and U6 Währinger Straße).'
  },
  {
    number: 19, postcode: '1190', name: 'Döbling', slug: '1190-doebling',
    zone: 'Leafy West', rent1Bed: '€1,080–€1,550', rent2Bed: '€1,650–€2,550',
    transit: 'U4 (Heiligenstadt, Spittelau), S45 (Oberdöbling, Krottenbachstraße), Trams D, 37, 38, Bus 35A & 38A',
    bestFor: 'Diplomatic families, international-school parents (AIS/Danube Intl commuters), and wine-hill enthusiasts.',
    vibe: 'Affluent northern hill district famous for Grinzing & Neustift am Walde Heurigen wine taverns, Kahlenberg vineyards, and stately villas.',
    highlights: ['Iconic Vienna vineyards, Kahlenberg & Leopoldsberg viewpoints, and Danube biking access', 'Home to American International School (AIS) and tranquil, leafy diplomatic streets', 'Fast U4 and Tram D access from Heiligenstadt and Nussdorf'],
    tradeoffs: ['Premium pricing for spacious family apartments and houses', 'Hillside villages like Sievering or Neustift depend on bus transfers to reach the U-Bahn'],
    meldeamtTip: 'Bezirksamt 19. Bezirk is on Gatterburggasse 14 (steps from Tram 37/38).'
  },
  {
    number: 20, postcode: '1200', name: 'Brigittenau', slug: '1200-brigittenau',
    zone: 'Inner Ring (2–9)', rent1Bed: '€860–€1,180', rent2Bed: '€1,250–€1,760',
    transit: 'U4 (Friedensbrücke, Heiligenstadt), U6 (Jägerstraße, Dresdner Straße, Handelskai), S-Bahn Handelskai, Trams 2, 5, 31, 33',
    bestFor: 'Students, young professionals, and value hunters wanting Danube Island & Augarten proximity.',
    vibe: 'Compact island district north of Leopoldstadt, bordered by the Danube Canal and Donauinsel with Hannovermarkt and Millennium City.',
    highlights: ['Fast bike/foot access to Donauinsel swimming beaches and Augarten Park', 'Very competitive rents while sitting just one bridge away from the 9th and 1st districts', 'Strong S-Bahn + U6 + U4 coverage around Handelskai and Wallensteinplatz'],
    tradeoffs: ['More utilitarian residential blocks along the eastern edge near Handelskai', 'Fewer trendy restaurants than neighboring 1020 Karmeliterviertel'],
    meldeamtTip: 'MA 62 Meldeservice 20. Bezirk sits right by Brigittaplatz 10 (U6 Jägerstraße / Tram 31).'
  },
  {
    number: 21, postcode: '1210', name: 'Floridsdorf', slug: '1210-floridsdorf',
    zone: 'Across the Danube', rent1Bed: '€820–€1,140', rent2Bed: '€1,220–€1,720',
    transit: 'U6 (Floridsdorf, Neue Donau), S-Bahn Stammstrecke hub (S1, S2, S3, S4, S7), Trams 25, 26, 30, 31',
    bestFor: 'Families, value-focused renters, and water/nature enthusiasts near Alte Donau and Bisamberg.',
    vibe: 'Spacious trans-Danube district combining major S-Bahn transit at Floridsdorf station with Alte Donau lakeside bathing and Bisamberg vineyards.',
    highlights: ['Direct S-Bahn Stammstrecke reaches Wien Mitte in 13 minutes and Praterstern in 7 minutes', 'Alte Donau swimming, sailing, and Bisamberg hill wine trails right on your doorstep', 'Larger modern apartments with balconies at far lower cost per square meter'],
    tradeoffs: ['Perceived “across the Danube” distance from Vienna’s historic inner nightlife', 'Outer suburban neighborhoods like Stammersdorf or Strebersdorf feel car-oriented'],
    meldeamtTip: 'Bezirksamt 21. Bezirk is directly at Am Spitz 1 (3-minute walk from U6/S-Bahn Floridsdorf).'
  },
  {
    number: 22, postcode: '1220', name: 'Donaustadt', slug: '1220-donaustadt',
    zone: 'Across the Danube', rent1Bed: '€890–€1,280', rent2Bed: '€1,340–€1,950',
    transit: 'U1 (Kaisermühlen-VIC, Alte Donau, Kagran, Kagraner Platz), U2 (Donaustadtbrücke, Aspernstraße, Seestadt), S80',
    bestFor: 'UN/IAEA/OSCE staff (VIC), Vienna International School families, and lovers of brand-new lakeside flats.',
    vibe: 'Vienna’s largest and fastest-growing district — home to UN City (VIC), Donau City skyline, Alte Donau beaches, Lobau wetlands, and Seestadt Aspern.',
    highlights: ['Walkable to United Nations / VIC (Kaisermühlen) and Vienna International School (VIS)', 'Brand-new energy-efficient apartments with balconies, pools, and lake access (Alte Donau & Seestadt)', 'Fast U1 reaches Stephansplatz in 10–15 minutes from Kaisermühlen or Kagran'],
    tradeoffs: ['Vast area: Seestadt Aspern sits 25–30 minutes from the 1st district via U2', 'Modern planned developments lack the historic Altbau street-cafe feel of inner districts'],
    meldeamtTip: 'MA 62 Meldeservice 22. Bezirk is at Schrödingerplatz 1 (steps from U1 Kagran / Donauzentrum).'
  },
  {
    number: 23, postcode: '1230', name: 'Liesing', slug: '1230-liesing',
    zone: 'Outer Gürtel & South', rent1Bed: '€820–€1,140', rent2Bed: '€1,220–€1,740',
    transit: 'U6 (Alterlaa, Erlaaer Straße, Perfektastraße, Siebenhirten), S-Bahn Liesing & Atzgersdorf, regional trains south',
    bestFor: 'Families wanting suburban calm, terrace apartments, Wienerwald proximity, and southern-corridor commuters.',
    vibe: 'Leafy southern residential district blending historic village cores (Mauer, Rodaun, Kalksburg), iconic Wohnpark Alterlaa, and modern Atzgersdorf developments.',
    highlights: ['Suburban space, greenery, and Mauer vineyards with easy access to Lower Austria & SCS shopping', 'Strong family housing stock with playgrounds, schools, and rooftop pools (Alterlaa)', 'Fast S-Bahn from Liesing to Meidling (7 min) and Hauptbahnhof (14 min)'],
    tradeoffs: ['Longer commute (30–40 min) to central Vienna nightlife and northern business hubs', 'Car ownership is more common in outer western parts like Rodaun or Kalksburg'],
    meldeamtTip: 'Bezirksamt 23. Bezirk is right next to S-Bahn Liesing at Perchtoldsdorfer Straße 2.'
  }
];
