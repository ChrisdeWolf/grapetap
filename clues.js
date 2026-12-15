// Cellar Rat clue bank.
// Five tiers of 30 clues, easiest (T1) to hardest (T5). Each day takes one clue
// from every tier, so a day always ramps from famous to obscure.
//   c   = the clue shown to the player
//   a   = the answer revealed after the tap
//   lat, lng = where the answer is
//   f   = fun fact shown after the tap
//   r   = optional radius in km that counts as a perfect tap (default 50)
// To add more days, add the same number of clues to every tier.

const T1 = [
  { c: "Only sparkling wine from this French region may legally be called by its name.", a: "Champagne, France", lat: 49.05, lng: 3.95, r: 60, f: "A standard bottle of Champagne holds roughly three times the pressure of a car tyre." },
  { c: "At the 1976 Judgment of Paris, wines from this California valley beat France's best in a blind tasting.", a: "Napa Valley, California", lat: 38.5, lng: -122.4, f: "The winning red was a Stag's Leap Wine Cellars Cabernet; the winning white was a Chateau Montelena Chardonnay." },
  { c: "This French port city gave its name to the region ranked by the famous 1855 Classification.", a: "Bordeaux, France", lat: 44.84, lng: -0.58, f: "The 1855 ranking was drawn up for a world's fair in Paris and has barely changed since." },
  { c: "Wines from these Italian hills between Florence and Siena once came in straw-wrapped flasks.", a: "Chianti, Tuscany", lat: 43.5, lng: 11.3, f: "The straw-covered bottle is called a fiasco." },
  { c: "Spain's most famous red wine region, built on Tempranillo along the river Ebro.", a: "Rioja, Spain", lat: 42.45, lng: -2.45, f: "The town of Haro in Rioja holds an annual wine fight where thousands of people soak each other in red wine." },
  { c: "Port wine is named after this city at the mouth of the Douro river.", a: "Porto, Portugal", lat: 41.15, lng: -8.61, f: "Port traditionally ages in lodges across the river in Vila Nova de Gaia rather than in Porto itself." },
  { c: "Medieval monks mapped the vineyards of this French region, the spiritual home of Pinot Noir and Chardonnay.", a: "Burgundy, France", lat: 47.02, lng: 4.84, r: 60, f: "Burgundy's individual vineyard plots, called climats, are a UNESCO World Heritage site." },
  { c: "This New Zealand region put Sauvignon Blanc on the world map in the 1980s.", a: "Marlborough, New Zealand", lat: -41.51, lng: 173.95, f: "Marlborough grows well over half of all New Zealand's wine." },
  { c: "The Malbec capital of the world sits in this province at the foot of the Andes.", a: "Mendoza, Argentina", lat: -32.89, lng: -68.84, r: 100, f: "Mendoza is a desert; its vineyards are irrigated with Andean snowmelt." },
  { c: "Australia's most famous Shiraz valley lies just north-east of Adelaide.", a: "Barossa Valley, Australia", lat: -34.53, lng: 138.95, f: "The Barossa has some of the oldest producing vines on Earth, planted in the 1840s." },
  { c: "The 2004 film Sideways sent two friends on a Pinot Noir road trip through this California wine country.", a: "Santa Ynez Valley, California", lat: 34.61, lng: -120.08, r: 60, f: "After the film, US Pinot Noir sales rose while Merlot's reputation took a hit." },
  { c: "This German river valley grows Riesling on dizzyingly steep slate slopes.", a: "Mosel, Germany", lat: 49.92, lng: 7.07, f: "Some Mosel vineyards are so steep that workers and equipment are hauled up on monorails." },
  { c: "The largest island in the Mediterranean, home of Nero d'Avola and Marsala.", a: "Sicily, Italy", lat: 37.6, lng: 14.0, r: 120, f: "Marsala was made famous by an English merchant, John Woodhouse, in the 1770s." },
  { c: "South Africa's best-known wine town sits about 50 km east of Cape Town.", a: "Stellenbosch, South Africa", lat: -33.93, lng: 18.86, f: "Pinotage, South Africa's signature grape, was created at Stellenbosch University in 1925." },
  { c: "Sherry comes from the 'triangle' around this Andalusian city, whose name the English mangled into the wine's name.", a: "Jerez, Spain", lat: 36.69, lng: -6.14, f: "Many sherries age under a living layer of yeast called flor." },
  { c: "Oregon's best-known wine valley, famous for Pinot Noir, runs south from Portland.", a: "Willamette Valley, Oregon", lat: 45.2, lng: -123.1, r: 70, f: "The valley lies at nearly the same latitude as Burgundy." },
  { c: "This sunny corner of south-east France is the world capital of pale rosé.", a: "Provence, France", lat: 43.5, lng: 6.1, r: 90, f: "Winemaking in Provence dates back about 2,600 years to Greek settlers at Marseille." },
  { c: "Italy's best-selling sparkling wine comes from hills north of Venice around Conegliano and Valdobbiadene.", a: "Prosecco hills, Italy", lat: 45.9, lng: 12.1, f: "The grape was renamed Glera in 2009 so that 'Prosecco' could be protected as a place name." },
  { c: "On this volcanic Greek island, vines are woven into low baskets to survive the fierce wind.", a: "Santorini, Greece", lat: 36.4, lng: 25.43, f: "Santorini's sandy volcanic soil kept phylloxera out, so some root systems are centuries old." },
  { c: "The 'king of wines and wine of kings' in Italy is this Nebbiolo from the Piedmont hills.", a: "Barolo, Italy", lat: 44.61, lng: 7.94, f: "The nearby town of Alba is as famous for white truffles as for wine." },
  { c: "Its name means 'the Pope's new castle', after the 14th-century popes who summered here near Avignon.", a: "Châteauneuf-du-Pape, France", lat: 44.06, lng: 4.83, f: "A 1954 local decree banned flying saucers from landing in the vineyards. It was never repealed." },
  { c: "Wine from this Atlantic island is deliberately heated, and was used to toast the US Declaration of Independence.", a: "Madeira, Portugal", lat: 32.75, lng: -16.95, f: "An opened bottle of Madeira can stay good for months, even years." },
  { c: "This Caucasus country claims 8,000 years of winemaking in buried clay jars called qvevri.", a: "Kakheti, Georgia", lat: 41.65, lng: 45.7, r: 130, f: "Georgia has more than 500 native grape varieties." },
  { c: "France's longest river gives its name to this valley of fairy-tale châteaux, Vouvray and Chinon.", a: "Loire Valley, France", lat: 47.39, lng: 0.69, r: 130, f: "The Loire is sometimes called the Garden of France." },
  { c: "In 1994 a grape thought extinct, Carmenère, was found hiding among 'Merlot' vines near this South American capital.", a: "Maipo Valley, Chile", lat: -33.7, lng: -70.7, r: 100, f: "Chile's isolation means it has never suffered a phylloxera outbreak." },
  { c: "Two hours north of Sydney, this valley is Australia's oldest wine region and famous for long-lived Semillon.", a: "Hunter Valley, Australia", lat: -32.78, lng: 151.3, f: "Hunter Semillon is picked early at low alcohol and can age for decades." },
  { c: "This French region on the Rhine has swapped between France and Germany and bottles its wine in tall, slim flutes.", a: "Alsace, France", lat: 48.08, lng: 7.36, f: "Unusually for France, Alsace labels its wines by grape variety." },
  { c: "Amarone comes from the hills outside this Italian city, the setting of Romeo and Juliet.", a: "Valpolicella, near Verona", lat: 45.44, lng: 10.99, f: "Amarone grapes are dried for months before pressing, concentrating the sugars." },
  { c: "Distil wine twice in copper stills near this town on the Charente river and you get a famous brandy.", a: "Cognac, France", lat: 45.7, lng: -0.33, f: "The spirit that evaporates from the barrels is known as the angels' share." },
  { c: "Chalk hills in this county on England's south coast now grow sparkling wine that rivals Champagne.", a: "Sussex, England", lat: 50.9, lng: -0.1, r: 80, f: "The chalk here is part of the same geological seam that runs under Champagne." },
];

const T2 = [
  { c: "Louis XIV reputedly called the sweet wine of this Hungarian region 'wine of kings, king of wines'.", a: "Tokaj, Hungary", lat: 48.12, lng: 21.41, f: "Tokaj's vineyards were classified in the 1700s, well before Bordeaux's." },
  { c: "This hilltop Loire town is synonymous with flinty Sauvignon Blanc.", a: "Sancerre, France", lat: 47.33, lng: 2.84, f: "The local goat's cheese, Crottin de Chavignol, is the classic match." },
  { c: "Burgundy's northern outpost makes steely Chardonnay on soil full of fossilised oyster shells.", a: "Chablis, France", lat: 47.81, lng: 3.8, f: "The soil is called Kimmeridgian, after a village in Dorset, England." },
  { c: "Vega Sicilia, Spain's most legendary estate, sits in this high-plateau region along the Duero river.", a: "Ribera del Duero, Spain", lat: 41.6, lng: -4.12, f: "Summer days here can be 20°C hotter than the nights." },
  { c: "Brunello comes from this Tuscan hill town south of Siena.", a: "Montalcino, Italy", lat: 43.06, lng: 11.49, f: "Brunello must age at least five years before it can be sold." },
  { c: "On the third Thursday of every November, this region's 'Nouveau' wine is released worldwide.", a: "Beaujolais, France", lat: 46.15, lng: 4.65, f: "Beaujolais is made from Gamay, a grape a Duke of Burgundy tried to ban in 1395." },
  { c: "Halfway between Los Angeles and San Francisco, this town's name means 'pass of the oaks'.", a: "Paso Robles, California", lat: 35.63, lng: -120.69, f: "Paso Robles is known for Zinfandel and Rhône-style blends." },
  { c: "This Washington State town with a repeating name is famous for Syrah, Cabernet and sweet onions.", a: "Walla Walla, Washington", lat: 46.06, lng: -118.34, f: "The Walla Walla Valley wine region spills across the border into Oregon." },
  { c: "Surfers and Cabernet lovers both head to this region in Australia's far south-west corner.", a: "Margaret River, Australia", lat: -33.95, lng: 115.07, f: "Its first commercial vineyards were only planted in the late 1960s." },
  { c: "This bay on the east coast of New Zealand's North Island is home to the Gimblett Gravels.", a: "Hawke's Bay, New Zealand", lat: -39.6, lng: 176.85, f: "The Gimblett Gravels are a former riverbed exposed after a flood in 1867." },
  { c: "A late-arriving messenger in 1775 led a monastery in this German region to 'invent' late-harvest wine.", a: "Rheingau, Germany", lat: 49.98, lng: 7.98, f: "The estate was Schloss Johannisberg, and the style became known as Spätlese." },
  { c: "Most Cava is made in this region just inland from Barcelona.", a: "Penedès, Spain", lat: 41.43, lng: 1.79, f: "Cava's traditional grapes are Macabeo, Xarel·lo and Parellada." },
  { c: "Vines climb the lava slopes of Europe's tallest active volcano.", a: "Mount Etna, Sicily", lat: 37.8, lng: 15.0, f: "Etna's vineyards reach around 1,000 metres above sea level." },
  { c: "In 1756 the Marquis of Pombal made this terraced river valley one of the world's first officially demarcated wine regions.", a: "Douro Valley, Portugal", lat: 41.19, lng: -7.55, f: "Some estates here still tread grapes by foot in stone troughs called lagares." },
  { c: "Austria's most scenic stretch of the Danube, between Melk and Krems, is terraced with Grüner Veltliner.", a: "Wachau, Austria", lat: 48.38, lng: 15.45, f: "The Wachau's top wine category is named Smaragd, after an emerald-green lizard that basks in the vineyards." },
  { c: "This South Australian strip is famous for 'terra rossa', a red soil over limestone that Cabernet loves.", a: "Coonawarra, Australia", lat: -37.29, lng: 140.83, f: "The prized strip of red soil is only about 2 km wide." },
  { c: "French Huguenot refugees settled this South African valley in 1688; its name means 'French corner'.", a: "Franschhoek, South Africa", lat: -33.91, lng: 19.12, f: "Many farms here still carry French names, such as La Motte and Chamonix." },
  { c: "Cooled by Pacific fog, this valley between Santiago and Valparaíso is Chile's white wine heartland.", a: "Casablanca Valley, Chile", lat: -33.32, lng: -71.41, f: "Commercial vineyards only arrived here in the 1980s." },
  { c: "Argentina's perfumed white grape Torrontés thrives in this high-altitude north-western town.", a: "Cafayate, Argentina", lat: -26.07, lng: -65.98, f: "Vineyards in the surrounding Calchaquí Valleys climb to about 3,000 metres." },
  { c: "Chateau Musar kept making wine through Lebanon's civil war in this valley.", a: "Bekaa Valley, Lebanon", lat: 33.85, lng: 35.9, f: "The Roman Temple of Bacchus at nearby Baalbek is one of the best preserved in the world." },
  { c: "This medieval hill town on Bordeaux's Right Bank has a church carved out of a single mass of limestone.", a: "Saint-Émilion, France", lat: 44.89, lng: -0.16, f: "Saint-Émilion is Merlot country, home of Château Cheval Blanc." },
  { c: "Albariño grows on granite pergolas in this rainy, green corner of north-west Spain.", a: "Rías Baixas, Spain", lat: 42.4, lng: -8.75, f: "The pergolas lift the grapes off the damp ground to keep rot away." },
  { c: "This Piedmont town lends its name to a sweet, gently fizzy Moscato.", a: "Asti, Italy", lat: 44.9, lng: 8.21, f: "Moscato d'Asti is usually only about 5% alcohol." },
  { c: "These long, narrow glacial lakes in upstate New York are America's Riesling stronghold.", a: "Finger Lakes, New York", lat: 42.6, lng: -76.9, r: 60, f: "The deep lakes store warmth and protect nearby vines from winter cold." },
  { c: "This lake valley in British Columbia is Canada's second-largest wine region.", a: "Okanagan Valley, Canada", lat: 49.5, lng: -119.6, r: 90, f: "Its southern tip is one of the only desert-like landscapes in Canada." },
  { c: "An hour east of Melbourne, this valley is Victoria's oldest wine region.", a: "Yarra Valley, Australia", lat: -37.73, lng: 145.5, f: "Its first vines were planted in 1838." },
  { c: "This vast, hot southern Portuguese region is also the heart of the world's cork production.", a: "Alentejo, Portugal", lat: 38.57, lng: -7.91, r: 100, f: "A cork oak can only be harvested about once every nine years." },
  { c: "Australia's island state, known for cool-climate sparkling wine and Pinot Noir.", a: "Tasmania, Australia", lat: -42.0, lng: 147.0, r: 150, f: "Tasmania makes only around 1% of Australia's wine, but much of its best fizz." },
  { c: "Commandaria, often called the oldest named wine still in production, comes from this Mediterranean island.", a: "Cyprus", lat: 34.85, lng: 32.9, r: 80, f: "It is named after the Commandery of the Knights Hospitaller, who made it in the 12th century." },
  { c: "Mexico's leading wine region is this valley in Baja California, just inland from Ensenada.", a: "Valle de Guadalupe, Mexico", lat: 32.07, lng: -116.62, f: "The valley produces the great majority of Mexican wine." },
];

const T3 = [
  { c: "Old Garnacha and Cariñena vines cling to black slate called llicorella in this Catalan region.", a: "Priorat, Spain", lat: 41.19, lng: 0.78, f: "Priorat and Rioja are the only two Spanish regions with the top DOCa status." },
  { c: "Louis Pasteur studied fermentation in this French region, home of nutty 'yellow wine'.", a: "Jura, France", lat: 46.9, lng: 5.77, f: "Vin jaune ages for more than six years under a film of yeast and is sold in a 62 cl bottle." },
  { c: "A single granite hill above the town of Tain on the Rhône produces this legendary Syrah.", a: "Hermitage, France", lat: 45.07, lng: 4.84, f: "Legend says a returning crusader lived on the hill as a hermit, giving it its name." },
  { c: "Italy's answer to Champagne comes from this area beside Lake Iseo in Lombardy.", a: "Franciacorta, Italy", lat: 45.63, lng: 10.0, f: "Franciacorta's first modern sparkling wine was made in 1961." },
  { c: "In this Alpine Italian province most people speak German and the wines include Lagrein and Gewürztraminer.", a: "Alto Adige (South Tyrol), Italy", lat: 46.5, lng: 11.35, f: "Gewürztraminer is often linked to the local village of Tramin." },
  { c: "Named for its dark native scrub, this region north of Cape Town is the home of South Africa's old-vine Chenin revolution.", a: "Swartland, South Africa", lat: -33.46, lng: 18.73, r: 60, f: "Swartland means 'black land' in Afrikaans." },
  { c: "Ridge's Monte Bello vineyard, a star of the 1976 Paris tasting, sits in these mountains above Silicon Valley.", a: "Santa Cruz Mountains, California", lat: 37.3, lng: -122.1, f: "Monte Bello won the 30th-anniversary re-tasting of the Judgment of Paris in 2006." },
  { c: "Uruguay's signature grape Tannat is mostly grown in this department around Montevideo.", a: "Canelones, Uruguay", lat: -34.52, lng: -56.28, f: "Tannat was brought to Uruguay by Basque settlers in the 19th century." },
  { c: "Mourvèdre makes powerful reds and serious rosé in this Mediterranean fishing port east of Marseille.", a: "Bandol, France", lat: 43.14, lng: 5.75, f: "Bandol reds must spend at least 18 months in oak." },
  { c: "Germany's sunniest wine region runs along the 85 km 'German Wine Route' just north of Alsace.", a: "Pfalz, Germany", lat: 49.35, lng: 8.15, f: "Bad Dürkheim in the Pfalz hosts what is billed as the world's largest wine festival." },
  { c: "The shallow lake by this Austrian town breeds noble rot; the country's wine was rocked by a 1985 antifreeze scandal.", a: "Rust, Burgenland, Austria", lat: 47.8, lng: 16.67, f: "The scandal led Austria to adopt some of the strictest wine laws in the world." },
  { c: "South of Santiago, this Chilean valley is known for Carmenère and the Apalta hillside.", a: "Colchagua Valley, Chile", lat: -34.65, lng: -71.2, f: "The valley's wine hub is the town of Santa Cruz." },
  { c: "This valley north of Adelaide makes bone-dry, lime-scented Riesling and championed the screw cap.", a: "Clare Valley, Australia", lat: -33.83, lng: 138.61, f: "Clare Riesling makers moved to screw caps together in 2000." },
  { c: "At the southern tip of New Zealand's North Island, this small village is revered for Pinot Noir.", a: "Martinborough, New Zealand", lat: -41.22, lng: 175.46, f: "The village streets are laid out in the shape of a Union Jack." },
  { c: "Xinomavro, the 'acid-black' grape, makes Greece's answer to Barolo around this Macedonian town.", a: "Naoussa, Greece", lat: 40.63, lng: 22.07, f: "Naoussa was one of the first appellations registered in Greece, in 1971." },
  { c: "The 'black wine' of this town on the river Lot is the original home of Malbec.", a: "Cahors, France", lat: 44.45, lng: 1.44, f: "Locally, Malbec is known as Côt or Auxerrois." },
  { c: "Cannonau from this Italian island is often credited for the longevity of locals in its 'blue zone'.", a: "Sardinia, Italy", lat: 40.1, lng: 9.3, r: 100, f: "Cannonau is the same grape as Grenache." },
  { c: "This region west of Austin, centred on Fredericksburg, is one of the most visited wine areas in the US.", a: "Texas Hill Country", lat: 30.27, lng: -98.87, r: 80, f: "Texas is among the largest wine-producing states in the US." },
  { c: "Thomas Jefferson tried and failed for decades to grow European vines at this Virginia estate.", a: "Monticello, Virginia", lat: 38.01, lng: -78.45, f: "Jefferson's vineyards were finally replanted with European vines in the 1980s." },
  { c: "This strip of land between two Great Lakes makes much of the world's icewine.", a: "Niagara Peninsula, Canada", lat: 43.15, lng: -79.3, f: "Icewine grapes must be picked frozen, at -8°C or colder." },
  { c: "At the foot of the Helan Mountains, this Chinese region buries its vines every winter to survive the cold.", a: "Ningxia, China", lat: 38.5, lng: 106.0, r: 100, f: "A Ningxia red won a top international trophy at the Decanter awards in 2011." },
  { c: "Japan's pink-skinned Koshu grape is grown in this prefecture in the shadow of Mount Fuji.", a: "Yamanashi, Japan", lat: 35.66, lng: 138.73, f: "Koshu is thought to have arrived in Japan along the Silk Road about a thousand years ago." },
  { c: "The last Tsar's winery at Massandra, with its vast cellar of old bottles, sits on this Black Sea peninsula.", a: "Massandra, Crimea", lat: 44.52, lng: 34.19, r: 60, f: "Massandra's collection holds bottles dating back to the 18th century." },
  { c: "Mileștii Mici, in this small country, holds the Guinness record for the largest wine collection, in about 200 km of tunnels.", a: "Mileștii Mici, Moldova", lat: 46.92, lng: 28.82, r: 60, f: "The tunnels are old limestone mines, and visitors tour them by car." },
  { c: "On this Canary island, each vine grows in its own pit dug into black volcanic ash.", a: "Lanzarote, Spain", lat: 28.97, lng: -13.7, f: "Low stone walls around each pit shelter the vine from the trade winds." },
  { c: "These UNESCO-listed vineyard terraces drop steeply into Lake Geneva.", a: "Lavaux, Switzerland", lat: 46.49, lng: 6.74, f: "The main grape here is Chasselas, and the Swiss drink nearly all of it themselves." },
  { c: "On this Azores island, vines grow inside thousands of tiny black lava-stone enclosures.", a: "Pico, Azores", lat: 38.5, lng: -28.4, f: "Laid end to end, the walls would stretch for thousands of kilometres." },
  { c: "Sassicaia, the original 'Super Tuscan', comes from this village on the Tuscan coast.", a: "Bolgheri, Italy", lat: 43.23, lng: 10.61, f: "Sassicaia was first sold as a humble 'table wine' because it broke the local rules." },
  { c: "Monks near this Languedoc town claim to have made sparkling wine in 1531, long before Champagne.", a: "Limoux, France", lat: 43.05, lng: 2.22, f: "The wine is Blanquette de Limoux, from the Mauzac grape." },
  { c: "A cave in this country held the oldest known winery, about 6,100 years old.", a: "Areni, Armenia", lat: 39.73, lng: 45.2, r: 80, f: "The same cave also yielded the world's oldest known leather shoe." },
];

const T4 = [
  { c: "Mencía is the star grape of this region on the pilgrim route to Santiago de Compostela.", a: "Bierzo, Spain", lat: 42.6, lng: -6.72, f: "Pilgrims on the Camino walk straight through Bierzo's vineyards." },
  { c: "Aglianico makes the 'Barolo of the South' around this village in the hills of Campania.", a: "Taurasi, Italy", lat: 40.96, lng: 14.99, f: "Aglianico is thought to have been brought to Italy by ancient Greeks." },
  { c: "Pinot Noir thrives in this Patagonian river valley, one of the world's southernmost wine regions.", a: "Río Negro, Argentina", lat: -39.03, lng: -67.58, r: 100, f: "The valley was made farmable by irrigation canals dug in the 19th century." },
  { c: "In this Alpine valley near the Swiss border, Nebbiolo goes by the name Chiavennasca.", a: "Valtellina, Italy", lat: 46.17, lng: 9.87, f: "Its dry-stone terraces run for roughly 2,500 km." },
  { c: "Near the mouth of the Loire, this region makes the classic oyster wine, aged 'sur lie'.", a: "Muscadet (Nantes), France", lat: 47.15, lng: -1.4, f: "The grape is Melon de Bourgogne, which originally came from Burgundy." },
  { c: "Tannat's French homeland is this Gascon village, where micro-oxygenation was invented to soften the wines.", a: "Madiran, France", lat: 43.55, lng: -0.06, f: "Tannat is among the grapes richest in procyanidins." },
  { c: "The modern 'orange wine' movement was born in this village on the Italian-Slovenian border.", a: "Oslavia, Friuli, Italy", lat: 45.97, lng: 13.62, f: "Winemaker Josko Gravner switched to Georgian clay qvevri here in the early 2000s." },
  { c: "This southern Austrian state bordering Slovenia is famous for Sauvignon Blanc and pumpkin-seed oil.", a: "South Styria, Austria", lat: 46.7, lng: 15.55, f: "Wooden wind-rattles called Klapotetz scare birds from the vines here." },
  { c: "Wines from the region around Würzburg come in a flat, round-bellied bottle called a Bocksbeutel.", a: "Franken, Germany", lat: 49.79, lng: 9.94, f: "Franken's signature grape is Silvaner." },
  { c: "One of Germany's northernmost regions, this tiny Pinot Noir valley was devastated by floods in July 2021.", a: "Ahr, Germany", lat: 50.54, lng: 7.1, f: "After the flood, winemakers across Germany sold mud-caked 'flood wine' bottles to raise funds." },
  { c: "'Bull's Blood' is named for a legend from the 1552 siege of this Hungarian town.", a: "Eger, Hungary", lat: 47.9, lng: 20.37, f: "Defenders' beards stained with red wine supposedly convinced the attackers they drank bull's blood." },
  { c: "The world's oldest living grapevine, more than 400 years old, still fruits on a house front in this Slovenian city.", a: "Maribor, Slovenia", lat: 46.56, lng: 15.65, f: "The vine yields only enough for about a hundred tiny bottles a year." },
  { c: "DNA testing in 2001 traced Zinfandel's origin to a nearly extinct grape near this Croatian coastal town.", a: "Kaštela, Croatia", lat: 43.55, lng: 16.35, f: "The grape is called Crljenak Kaštelanski, or Tribidrag." },
  { c: "Zibibbo grapes are dried into sweet passito on this windswept Italian island closer to Tunisia than to Sicily.", a: "Pantelleria, Italy", lat: 36.8, lng: 11.98, f: "The island's low bush-vine training is on UNESCO's intangible heritage list." },
  { c: "In this Basque fishing town, slightly fizzy Txakoli is poured from a great height.", a: "Getaria, Spain", lat: 43.3, lng: -2.2, f: "Getaria was also the home of Juan Sebastián Elcano, who completed the first circumnavigation of the globe." },
  { c: "In this tiny Portuguese region near Sintra, ungrafted vines grow in beach sand that phylloxera could not cross.", a: "Colares, Portugal", lat: 38.8, lng: -9.45, f: "The main grape is the rare red Ramisco." },
  { c: "Its name means 'heaven and earth'; this valley behind the whale-watching town of Hermanus grows Pinot Noir.", a: "Hemel-en-Aarde, South Africa", lat: -34.4, lng: 19.2, f: "Hamilton Russell pioneered wine here in the 1970s." },
  { c: "This town on the Murray River makes some of the world's richest fortified Muscats.", a: "Rutherglen, Australia", lat: -36.05, lng: 146.46, f: "The oldest tier, labelled Rare, averages more than 20 years in barrel." },
  { c: "A ferry ride from Auckland, this island is known for Bordeaux-style reds.", a: "Waiheke Island, New Zealand", lat: -36.8, lng: 175.1, f: "The island's first vineyard was planted in the late 1970s." },
  { c: "Vineyards sit about 1,400 metres up in this Colorado valley around the town of Palisade.", a: "Grand Valley, Colorado", lat: 39.11, lng: -108.35, f: "Palisade is just as famous for its peaches." },
  { c: "Merlot and Cabernet Franc grow on this slender eastern prong of a New York island.", a: "North Fork, Long Island", lat: 41.0, lng: -72.5, f: "The first commercial vineyard here was planted in 1973 on a former potato farm." },
  { c: "Growers in this Lake Ontario county bury their vines under soil each winter.", a: "Prince Edward County, Canada", lat: 43.95, lng: -77.2, f: "The practice is called hilling up, and protects buds from deep frost." },
  { c: "Italian immigrants founded Brazil's wine heartland in these southern highlands around Bento Gonçalves.", a: "Serra Gaúcha, Brazil", lat: -29.17, lng: -51.52, f: "The region is best known for sparkling wine." },
  { c: "This Bolivian city's vineyards, at up to 2,000 metres, also supply the national spirit singani.", a: "Tarija, Bolivia", lat: -21.53, lng: -64.73, f: "Singani is distilled from Muscat of Alexandria grapes." },
  { c: "This desert city is Peru's wine and pisco capital.", a: "Ica, Peru", lat: -14.07, lng: -75.73, f: "A natural oasis, Huacachina, sits among the sand dunes just outside town." },
  { c: "Changyu, China's oldest modern winery, was founded in 1892 in this port city in Shandong.", a: "Yantai, China", lat: 37.5, lng: 121.4, f: "Changyu's founder, Zhang Bishi, made his fortune in Southeast Asia before coming home to make wine." },
  { c: "Sula Vineyards turned this city north-east of Mumbai into India's wine capital.", a: "Nashik, India", lat: 20.0, lng: 73.78, f: "Grapes here are harvested in winter, from January to March." },
  { c: "Vines grow on volcanic basalt on this disputed plateau above the Sea of Galilee.", a: "Golan Heights", lat: 33.0, lng: 35.75, f: "Vineyards here reach about 1,200 metres above sea level." },
  { c: "Wine is aged in caves carved from soft volcanic rock in this Turkish region of 'fairy chimneys'.", a: "Cappadocia, Turkey", lat: 38.63, lng: 34.83, r: 60, f: "The local white grape is called Emir." },
  { c: "The smallest town in Bulgaria gives its name to a grape whose wine Winston Churchill reputedly ordered by the barrel.", a: "Melnik, Bulgaria", lat: 41.52, lng: 23.39, f: "Melnik has only a few hundred residents and is surrounded by sandstone pyramids." },
];

const T5 = [
  { c: "Horticulturist T.V. Munson shipped rootstocks from this north Texas town to help save France's vines from phylloxera.", a: "Denison, Texas", lat: 33.76, lng: -96.54, f: "France awarded Munson the Legion of Honour, and Denison is twinned with Cognac." },
  { c: "In his final exile, Napoleon had sweet Constantia wine shipped to this remote Atlantic island.", a: "Saint Helena", lat: -15.95, lng: -5.7, f: "He is said to have asked for a glass of it on his deathbed." },
  { c: "'Vin de Tahiti' is grown on this coral atoll in French Polynesia, with two harvests a year.", a: "Rangiroa, French Polynesia", lat: -14.97, lng: -147.63, r: 80, f: "The grapes travel to the winery by boat across the lagoon." },
  { c: "China's 'Grape Valley' lies in this desert depression, one of the lowest and hottest places in the country.", a: "Turpan, Xinjiang, China", lat: 42.95, lng: 89.18, r: 70, f: "Vines here are watered by ancient underground channels called karez." },
  { c: "Legend (not DNA) links the Syrah grape to this Persian city, celebrated for wine by the poet Hafez.", a: "Shiraz, Iran", lat: 29.6, lng: 52.54, f: "DNA testing showed Syrah actually comes from south-eastern France." },
  { c: "Pottery jars about 7,000 years old with wine residue were dug up at Hajji Firuz Tepe in these mountains.", a: "Hajji Firuz Tepe, Zagros Mountains, Iran", lat: 37.0, lng: 45.47, r: 100, f: "The jars also contained tree resin, probably added as a preservative." },
  { c: "Wine bars called thermopolia and intact vineyards were preserved here by an eruption in AD 79.", a: "Pompeii, Italy", lat: 40.75, lng: 14.49, f: "Vineyards have been replanted inside the ruins using the ancient layout." },
  { c: "A museum in this German city on the Rhine holds the world's oldest unopened bottle of wine, from about AD 325.", a: "Speyer, Germany", lat: 49.32, lng: 8.43, f: "The Roman bottle was sealed with wax and a layer of olive oil." },
  { c: "The town hall cellar in this north German port city holds a cask of Rhine wine from 1653.", a: "Bremen, Germany", lat: 53.08, lng: 8.81, f: "The Bremen Ratskeller has been serving wine since 1405." },
  { c: "Casa Madero, the oldest winery in the Americas, was founded in 1597 in this Mexican desert town.", a: "Parras de la Fuente, Mexico", lat: 25.44, lng: -102.18, f: "'Parras' means grapevines; the Spanish found wild vines growing here." },
  { c: "Norse explorers named their New World discovery 'Vinland'; their only confirmed settlement is on this island.", a: "L'Anse aux Meadows, Newfoundland", lat: 51.6, lng: -55.53, r: 150, f: "No wild grapes grow this far north, so the 'wine land' itself probably lay further south." },
  { c: "German settlers made this Missouri River town a wine capital before Prohibition, championing the Norton grape.", a: "Hermann, Missouri", lat: 38.7, lng: -91.44, f: "Before Prohibition, Missouri was one of the biggest wine-producing states in the US." },
  { c: "New Zealand's first grapevines were planted in 1819 by missionary Samuel Marsden at this northern settlement.", a: "Kerikeri, Bay of Islands, New Zealand", lat: -35.23, lng: 173.95, f: "New Zealand's first recorded wine was made nearby at Waitangi in the 1830s." },
  { c: "Shakespeare's characters drink 'Canary' wine, most of which came from this island with Spain's highest peak.", a: "Tenerife, Canary Islands", lat: 28.3, lng: -16.55, f: "Many vines here are trained in long plaits called cordón trenzado." },
  { c: "Just eight degrees south of the equator, this Indonesian holiday island harvests wine grapes year-round.", a: "Bali, Indonesia", lat: -8.2, lng: 114.9, r: 80, f: "The vines never go dormant, so one plant can be picked several times a year." },
  { c: "Thailand's 'new latitude' wines grow on the edge of this national park north-east of Bangkok.", a: "Khao Yai, Thailand", lat: 14.55, lng: 101.4, r: 70, f: "Elephants from the park occasionally wander through the vineyards." },
  { c: "Ethiopia's first modern vineyards were planted beside this Rift Valley lake south of Addis Ababa.", a: "Lake Ziway, Ethiopia", lat: 7.93, lng: 38.72, r: 70, f: "The vineyards are ringed by trenches to keep hippos and pythons out." },
  { c: "A natural spring lets Neuras, one of the driest wineries on Earth, grow Shiraz on the edge of this desert.", a: "Neuras, Namib Desert, Namibia", lat: -24.47, lng: 16.23, r: 120, f: "The nearest town of any size is well over a hundred kilometres away." },
  { c: "Warm cooling water from the Olkiluoto nuclear power plant heats an experimental vineyard in this Nordic country.", a: "Olkiluoto, Finland", lat: 61.24, lng: 21.44, r: 100, f: "The plant's staff harvest the grapes for an in-house wine." },
  { c: "Malmsey wine takes its name from this rock fortress town in the Peloponnese.", a: "Monemvasia, Greece", lat: 36.69, lng: 23.05, f: "In Shakespeare's Richard III, the Duke of Clarence is drowned in a butt of malmsey." },
  { c: "In the Gospel of John, water was turned into wine at a wedding in this Galilean village.", a: "Cana (Kafr Kanna), Galilee", lat: 32.75, lng: 35.34, f: "Several villages claim to be the biblical Cana; Kafr Kanna is the traditional favourite." },
  { c: "A tiny working vineyard, Clos Montmartre, survives on a hill inside this capital city.", a: "Montmartre, Paris", lat: 48.89, lng: 2.34, f: "Its few hundred bottles are auctioned for charity every year." },
  { c: "This capital has hundreds of hectares of vineyards inside its city limits, served in taverns called Heurigen.", a: "Vienna, Austria", lat: 48.25, lng: 16.35, f: "Its traditional field blend is called Wiener Gemischter Satz." },
  { c: "In the Cape Verde islands, vines are planted in the ash inside this active volcano's crater.", a: "Fogo, Cape Verde", lat: 14.95, lng: -24.35, f: "An eruption in 2014 buried the village winery, which was rebuilt." },
  { c: "French colonists left a wine tradition in this cool Vietnamese highland resort town.", a: "Da Lat, Vietnam", lat: 11.94, lng: 108.44, f: "Da Lat sits about 1,500 metres up and is known as the City of Eternal Spring." },
  { c: "A winery on the slopes of Haleakalā, on this Hawaiian island, is famous for pineapple wine.", a: "Maui, Hawaii", lat: 20.65, lng: -156.4, f: "The ranch once hosted Hawaii's King Kalākaua." },
  { c: "On this Croatian island, the UNESCO-listed Stari Grad Plain keeps vineyard plots laid out by Greeks in the 4th century BC.", a: "Hvar, Croatia", lat: 43.18, lng: 16.6, f: "The plots are still divided by the original dry-stone walls." },
  { c: "According to Genesis, Noah planted a vineyard after the ark came to rest on this mountain.", a: "Mount Ararat, Turkey", lat: 39.7, lng: 44.3, r: 80, f: "Noah is also the Bible's first recorded case of having one glass too many." },
  { c: "Napoleon's first exile was on this Tuscan island, known for sweet red Aleatico.", a: "Elba, Italy", lat: 42.78, lng: 10.27, f: "He stayed less than a year before escaping back to France." },
  { c: "The rare white grape Kéknyelű grows on a volcanic hill on the north shore of Central Europe's largest lake.", a: "Badacsony, Lake Balaton, Hungary", lat: 46.8, lng: 17.5, f: "Kéknyelű means 'blue-stalked'." },
];

const TIERS = [T1, T2, T3, T4, T5];
const DAYS_IN_BANK = T1.length;
// Each tier is walked in a different fixed order so the same combinations
// don't line up, and day N always gets one clue from every tier.
const STEPS = [[1, 0], [7, 3], [11, 5], [13, 8], [17, 11]];

function cluesForDay(dayNumber) {
  const i = (((dayNumber - 1) % DAYS_IN_BANK) + DAYS_IN_BANK) % DAYS_IN_BANK;
  return TIERS.map((tier, t) => tier[(i * STEPS[t][0] + STEPS[t][1]) % DAYS_IN_BANK]);
}

if (typeof module !== "undefined") module.exports = { TIERS, cluesForDay, DAYS_IN_BANK };
