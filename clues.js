// GrapeTap clue bank.
// Five tiers of 34 clues, easiest (T1) to hardest (T5). Each day takes one clue
// from every tier, so a day always ramps from famous to obscure.
//   c   = the clue shown to the player
//   a   = the answer revealed after the tap
//   lat, lng = where the answer is
//   f   = fun fact shown after the tap
//   r   = optional radius in km that counts as a perfect tap (default 50)
//   b   = optional brand the clue is about (never shown to the player)
// To add more days, add the same number of clues to every tier.

const T1 = [
  { c: "Only sparkling wine from this region may legally carry its name; a monk called Dom Pérignon worked its cellars.", a: "Champagne, France", lat: 49.05, lng: 3.95, r: 60, f: "A standard bottle of Champagne holds roughly three times the pressure of a car tyre." },
  { c: "At the 1976 Judgment of Paris, wines from this valley beat France's best in a blind tasting.", a: "Napa Valley, California", lat: 38.5, lng: -122.4, f: "The winning red was a Stag's Leap Wine Cellars Cabernet; the winning white was a Chateau Montelena Chardonnay." },
  { c: "This port city gave its name to the region ranked by the famous 1855 Classification.", a: "Bordeaux, France", lat: 44.84, lng: -0.58, f: "The 1855 ranking was drawn up for a world's fair in Paris and has barely changed since." },
  { c: "Wines from these hills between Florence and Siena once came in straw-wrapped flasks.", a: "Chianti, Tuscany", lat: 43.5, lng: 11.3, f: "The straw-covered bottle is called a fiasco." },
  { c: "The best-known home of Tempranillo, this region lies along the river Ebro.", a: "Rioja, Spain", lat: 42.45, lng: -2.45, f: "The town of Haro in Rioja holds an annual wine fight where thousands of people soak each other in red wine." },
  { c: "Port wine is named after this city at the mouth of the Douro river.", a: "Porto, Portugal", lat: 41.15, lng: -8.61, f: "Port traditionally ages in lodges across the river in Vila Nova de Gaia rather than in Porto itself." },
  { c: "Medieval monks mapped the vineyards of this region, the spiritual home of Pinot Noir and Chardonnay.", a: "Burgundy, France", lat: 47.02, lng: 4.84, r: 60, f: "Burgundy's individual vineyard plots, called climats, are a UNESCO World Heritage site." },
  { c: "Led by Cloudy Bay, this region put Southern Hemisphere Sauvignon Blanc on the world map in the 1980s.", a: "Marlborough, New Zealand", lat: -41.51, lng: 173.95, f: "Marlborough grows well over half of all New Zealand's wine." },
  { c: "The Malbec capital of the world sits in this province at the foot of the Andes.", a: "Mendoza, Argentina", lat: -32.89, lng: -68.84, r: 100, f: "Mendoza is a desert; its vineyards are irrigated with Andean snowmelt." },
  { c: "Settled by Silesian immigrants in the 1840s, this valley is its country's most famous source of Shiraz.", a: "Barossa Valley, Australia", lat: -34.53, lng: 138.95, f: "The Barossa has some of the oldest producing vines on Earth, planted in the 1840s." },
  { c: "The 2004 film Sideways sent two friends on a Pinot Noir road trip through this wine country.", a: "Santa Ynez Valley, California", lat: 34.61, lng: -120.08, r: 60, f: "After the film, US Pinot Noir sales rose while Merlot's reputation took a hit." },
  { c: "This river valley grows Riesling on dizzyingly steep slate slopes.", a: "Mosel, Germany", lat: 49.92, lng: 7.07, f: "Some Mosel vineyards are so steep that workers and equipment are hauled up on monorails." },
  { c: "The largest island in the Mediterranean, home of Nero d'Avola and Marsala.", a: "Sicily, Italy", lat: 37.6, lng: 14.0, r: 120, f: "Marsala was made famous by an English merchant, John Woodhouse, in the 1770s." },
  { c: "This oak-lined university town is the heart of the Cape Winelands.", a: "Stellenbosch, South Africa", lat: -33.93, lng: 18.86, f: "Pinotage, South Africa's signature grape, was created at Stellenbosch University in 1925." },
  { c: "Sherry comes from the 'triangle' around this city, whose name the English mangled into the wine's name.", a: "Jerez, Spain", lat: 36.69, lng: -6.14, f: "Many sherries age under a living layer of yeast called flor." },
  { c: "Famous for Pinot Noir, this valley runs south from the city of Portland.", a: "Willamette Valley, Oregon", lat: 45.2, lng: -123.1, r: 70, f: "The valley lies at nearly the same latitude as Burgundy." },
  { c: "This sunny Mediterranean region is the world capital of pale rosé.", a: "Provence, France", lat: 43.5, lng: 6.1, r: 90, f: "Winemaking in Provence dates back about 2,600 years to Greek settlers at Marseille." },
  { c: "The world's best-selling sparkling wine comes from hills around Conegliano and Valdobbiadene.", a: "Prosecco hills, Italy", lat: 45.9, lng: 12.1, f: "The grape was renamed Glera in 2009 so that 'Prosecco' could be protected as a place name." },
  { c: "On this volcanic island, vines are woven into low baskets to survive the fierce wind.", a: "Santorini, Greece", lat: 36.4, lng: 25.43, f: "Santorini's sandy volcanic soil kept phylloxera out, so some root systems are centuries old." },
  { c: "Called the 'king of wines and wine of kings', this Nebbiolo red is named after a village in the Langhe hills.", a: "Barolo, Italy", lat: 44.61, lng: 7.94, f: "The nearby town of Alba is as famous for white truffles as for wine." },
  { c: "Its name means 'the Pope's new castle', after the 14th-century popes who spent their summers here.", a: "Châteauneuf-du-Pape, France", lat: 44.06, lng: 4.83, f: "A 1954 local decree banned flying saucers from landing in the vineyards. It was never repealed." },
  { c: "Wine from this Atlantic island is deliberately heated, and was used to toast the US Declaration of Independence.", a: "Madeira, Portugal", lat: 32.75, lng: -16.95, f: "An opened bottle of Madeira can stay good for months, even years." },
  { c: "Winemaking in buried clay jars called qvevri goes back 8,000 years in this region of the Caucasus.", a: "Kakheti, Georgia", lat: 41.65, lng: 45.7, r: 130, f: "Georgia has more than 500 native grape varieties." },
  { c: "This river valley of fairy-tale châteaux is home to Vouvray and Chinon.", a: "Loire Valley, France", lat: 47.39, lng: 0.69, r: 130, f: "The Loire is sometimes called the Garden of France." },
  { c: "In 1994 a grape thought extinct, Carmenère, was found hiding among 'Merlot' vines in this valley beside a capital city.", a: "Maipo Valley, Chile", lat: -33.7, lng: -70.7, r: 100, f: "Chile's isolation means it has never suffered a phylloxera outbreak." },
  { c: "Famous for long-lived Semillon, this valley is its country's oldest wine region, two hours north of its biggest city.", a: "Hunter Valley, Australia", lat: -32.78, lng: 151.3, f: "Hunter Semillon is picked early at low alcohol and can age for decades." },
  { c: "This region on the Rhine has changed nationality several times and bottles its wine in tall, slim flutes.", a: "Alsace, France", lat: 48.08, lng: 7.36, f: "Unusually for France, Alsace labels its wines by grape variety." },
  { c: "Amarone comes from the hills outside the city where Romeo and Juliet is set.", a: "Valpolicella, near Verona", lat: 45.44, lng: 10.99, f: "Amarone grapes are dried for months before pressing, concentrating the sugars." },
  { c: "Distil wine twice in copper stills near this town on the Charente river and you get a famous brandy.", a: "Cognac, France", lat: 45.7, lng: -0.33, f: "The spirit that evaporates from the barrels is known as the angels' share." },
  { c: "Chalk hills in this south-coast county now grow sparkling wine that rivals Champagne.", a: "Sussex, England", lat: 50.9, lng: -0.1, r: 80, f: "The chalk here is part of the same geological seam that runs under Champagne." },
  // FXMUSA brand clues (b = brand; two clues about one brand never share a day)
  { b: "Mionetto", c: "Francesco Mionetto founded his Prosecco house in 1887 in this hill town, which is still the brand's home.", a: "Valdobbiadene, Italy", lat: 45.9, lng: 12.0, f: "Mionetto was among the first Prosecco brands imported to the US, and the first to open an office there." },
  { b: "Freixenet", c: "Freixenet, the cava house behind Cordon Negro's black bottle, was founded in 1914 in this Catalan town.", a: "Sant Sadurní d'Anoia, Spain", lat: 41.43, lng: 1.79, f: "Cordon Negro launched in 1974, and its matte black bottle is now known worldwide." },
  { b: "Korbel", c: "Korbel has made sparkling wine by the traditional method in this Sonoma County river valley since 1882.", a: "Russian River Valley (Guerneville), California", lat: 38.5, lng: -123.0, f: "Korbel sparkling wines have been served at 10 US presidential inaugurations." },
  { b: "Alfred Gratien", c: "Champagne house Alfred Gratien, founded in 1864, makes its wines in this town on the Marne.", a: "Épernay, France", lat: 49.04, lng: 3.96, f: "Along with Krug, Alfred Gratien is the only major Champagne house to age all its wine in oak barrels, and it skips malolactic fermentation." },
];

const T2 = [
  { c: "Louis XIV reputedly called the sweet wine of this region 'wine of kings, king of wines'.", a: "Tokaj, Hungary", lat: 48.12, lng: 21.41, f: "Tokaj's vineyards were classified in the 1700s, well before Bordeaux's." },
  { c: "This hilltop town on the upper Loire is synonymous with flinty Sauvignon Blanc.", a: "Sancerre, France", lat: 47.33, lng: 2.84, f: "The local goat's cheese, Crottin de Chavignol, is the classic match." },
  { c: "This town makes steely Chardonnay on soil full of fossilised oyster shells.", a: "Chablis, France", lat: 47.81, lng: 3.8, f: "The soil is called Kimmeridgian, after a village in Dorset, England." },
  { c: "The legendary Vega Sicilia estate sits in this high-plateau region along the Duero river.", a: "Ribera del Duero, Spain", lat: 41.6, lng: -4.12, f: "Summer days here can be 20°C hotter than the nights." },
  { c: "Brunello comes from this hill town south of Siena.", a: "Montalcino, Italy", lat: 43.06, lng: 11.49, f: "Brunello must age at least five years before it can be sold." },
  { c: "On the third Thursday of every November, this region's 'Nouveau' wine is released worldwide.", a: "Beaujolais, France", lat: 46.15, lng: 4.65, f: "Beaujolais is made from Gamay, a grape a Duke of Burgundy tried to ban in 1395." },
  { c: "Halfway between Los Angeles and San Francisco, this town's name means 'pass of the oaks'.", a: "Paso Robles, California", lat: 35.63, lng: -120.69, f: "Paso Robles is known for Zinfandel and Rhône-style blends." },
  { c: "This town with a repeating name is famous for Syrah, Cabernet and sweet onions.", a: "Walla Walla, Washington", lat: 46.06, lng: -118.34, f: "The Walla Walla Valley wine region spills across the border into Oregon." },
  { c: "Surfers and Cabernet lovers both head to this region in the far south-west corner of its continent.", a: "Margaret River, Australia", lat: -33.95, lng: 115.07, f: "Its first commercial vineyards were only planted in the late 1960s." },
  { c: "This bay is home to the Gimblett Gravels, a patch of stony ground prized for Syrah and Bordeaux blends.", a: "Hawke's Bay, New Zealand", lat: -39.6, lng: 176.85, f: "The Gimblett Gravels are a former riverbed exposed after a flood in 1867." },
  { c: "A late-arriving messenger in 1775 led an estate in this Riesling region to 'invent' late-harvest wine.", a: "Rheingau, Germany", lat: 49.98, lng: 7.98, f: "The estate was Schloss Johannisberg, and the style became known as Spätlese." },
  { c: "Most Cava is made in this region just inland from a major Mediterranean port city.", a: "Penedès, Spain", lat: 41.43, lng: 1.79, f: "Cava's traditional grapes are Macabeo, Xarel·lo and Parellada." },
  { c: "Vines climb the lava slopes of Europe's tallest active volcano.", a: "Mount Etna, Sicily", lat: 37.8, lng: 15.0, f: "Etna's vineyards reach around 1,000 metres above sea level." },
  { c: "In 1756 the Marquis of Pombal made this terraced river valley one of the world's first officially demarcated wine regions.", a: "Douro Valley, Portugal", lat: 41.19, lng: -7.55, f: "Some estates here still tread grapes by foot in stone troughs called lagares." },
  { c: "On this scenic stretch of the Danube between Melk and Krems, steep terraces grow Grüner Veltliner.", a: "Wachau, Austria", lat: 48.38, lng: 15.45, f: "The Wachau's top wine category is named Smaragd, after an emerald-green lizard that basks in the vineyards." },
  { c: "This narrow strip of 'terra rossa', a red soil over limestone, is famous for Cabernet Sauvignon.", a: "Coonawarra, Australia", lat: -37.29, lng: 140.83, f: "The prized strip of red soil is only about 2 km wide." },
  { c: "Huguenot refugees settled this valley in 1688; its name means 'French corner'.", a: "Franschhoek, South Africa", lat: -33.91, lng: 19.12, f: "Many farms here still carry French names, such as La Motte and Chamonix." },
  { c: "Cooled by Pacific fog, this white wine valley lies between a capital city and the port of Valparaíso.", a: "Casablanca Valley, Chile", lat: -33.32, lng: -71.41, f: "Commercial vineyards only arrived here in the 1980s." },
  { c: "The perfumed white grape Torrontés thrives around this high-altitude Andean town.", a: "Cafayate, Argentina", lat: -26.07, lng: -65.98, f: "Vineyards in the surrounding Calchaquí Valleys climb to about 3,000 metres." },
  { c: "Chateau Musar kept making wine through a 15-year civil war in this valley.", a: "Bekaa Valley, Lebanon", lat: 33.85, lng: 35.9, f: "The Roman Temple of Bacchus at nearby Baalbek is one of the best preserved in the world." },
  { c: "This medieval hill town in Merlot country has a church carved out of a single mass of limestone.", a: "Saint-Émilion, France", lat: 44.89, lng: -0.16, f: "Saint-Émilion is Merlot country, home of Château Cheval Blanc." },
  { c: "Albariño grows on granite pergolas in this rainy, green Atlantic region of fjord-like inlets.", a: "Rías Baixas, Spain", lat: 42.4, lng: -8.75, f: "The pergolas lift the grapes off the damp ground to keep rot away." },
  { c: "This town lends its name to a sweet, gently fizzy Moscato.", a: "Asti, Italy", lat: 44.9, lng: 8.21, f: "Moscato d'Asti is usually only about 5% alcohol." },
  { c: "These long, narrow glacial lakes are a Riesling stronghold.", a: "Finger Lakes, New York", lat: 42.6, lng: -76.9, r: 60, f: "The deep lakes store warmth and protect nearby vines from winter cold." },
  { c: "This long lake valley, said to hide a monster called Ogopogo, grows wine at about 50 degrees north.", a: "Okanagan Valley, Canada", lat: 49.5, lng: -119.6, r: 90, f: "Its southern tip is one of the only desert-like landscapes in Canada." },
  { c: "An hour east of Melbourne, this valley is Victoria's oldest wine region.", a: "Yarra Valley, Australia", lat: -37.73, lng: 145.5, f: "Its first vines were planted in 1838." },
  { c: "This vast, hot region is the heart of the world's cork production.", a: "Alentejo, Portugal", lat: 38.57, lng: -7.91, r: 100, f: "A cork oak can only be harvested about once every nine years." },
  { c: "This island state is known for cool-climate sparkling wine, Pinot Noir and its own 'devil'.", a: "Tasmania, Australia", lat: -42.0, lng: 147.0, r: 150, f: "Tasmania makes only around 1% of Australia's wine, but much of its best fizz." },
  { c: "Commandaria, often called the oldest named wine still in production, comes from this Mediterranean island.", a: "Cyprus", lat: 34.85, lng: 32.9, r: 80, f: "It is named after the Commandery of the Knights Hospitaller, who made it in the 12th century." },
  { c: "This valley just inland from the port of Ensenada produces most of its country's wine.", a: "Valle de Guadalupe, Mexico", lat: 32.07, lng: -116.62, f: "The valley produces the great majority of Mexican wine." },
  // FXMUSA brand clues (b = brand; two clues about one brand never share a day)
  { b: "Gloria Ferrer", c: "Named after José Ferrer's wife, Gloria Ferrer was the first sparkling wine producer in this cool region spanning Napa and Sonoma.", a: "Carneros, California", lat: 38.24, lng: -122.4, f: "The first vines went in in 1984, and the winery opened in 1986." },
  { b: "Schloss Johannisberg", c: "Only Riesling has grown at this hilltop Rheingau estate since 1720, and it calls itself the oldest Riesling winery in the world.", a: "Schloss Johannisberg, Germany", lat: 50.0, lng: 7.98, f: "Its vineyards are first mentioned in records from the year 817." },
  { b: "Castello di Monsanto", c: "Castello di Monsanto makes its Chianti Classico around a hilltop castle in this commune between Florence and Siena.", a: "Barberino Tavarnelle, Tuscany", lat: 43.53, lng: 11.18, f: "Monsanto's 1962 Il Poggio Riserva is often called the first true cru of Chianti Classico." },
  { b: "Segura Viudas", c: "Segura Viudas makes cava at a stone manor that began as a defensive tower about a thousand years ago, in this Penedès village.", a: "Torrelavit, Spain", lat: 41.45, lng: 1.73, f: "A deed from 1156 calls the building Domus de Reÿm, 'the house of grapes'." },
];

const T3 = [
  { c: "Old Garnacha and Cariñena vines cling to black slate called llicorella in this region.", a: "Priorat, Spain", lat: 41.19, lng: 0.78, f: "Priorat and Rioja are the only two Spanish regions with the top DOCa status." },
  { c: "Louis Pasteur studied fermentation in this region, home of nutty 'yellow wine'.", a: "Jura, France", lat: 46.9, lng: 5.77, f: "Vin jaune ages for more than six years under a film of yeast and is sold in a 62 cl bottle." },
  { c: "A single granite hill above the town of Tain produces this legendary Syrah.", a: "Hermitage, France", lat: 45.07, lng: 4.84, f: "Legend says a returning crusader lived on the hill as a hermit, giving it its name." },
  { c: "This traditional-method sparkling wine region sits beside Lake Iseo.", a: "Franciacorta, Italy", lat: 45.63, lng: 10.0, f: "Franciacorta's first modern sparkling wine was made in 1961." },
  { c: "Most people in this Alpine province speak German, though it is in neither Germany nor Austria; its wines include Lagrein.", a: "Alto Adige (South Tyrol), Italy", lat: 46.5, lng: 11.35, f: "Gewürztraminer is often linked to the local village of Tramin." },
  { c: "Named for its dark native scrub, this region is the home of an old-vine Chenin Blanc revolution.", a: "Swartland, South Africa", lat: -33.46, lng: 18.73, r: 60, f: "Swartland means 'black land' in Afrikaans." },
  { c: "Ridge's Monte Bello vineyard, a star of the 1976 Paris tasting, sits in these mountains above Silicon Valley.", a: "Santa Cruz Mountains, California", lat: 37.3, lng: -122.1, f: "Monte Bello won the 30th-anniversary re-tasting of the Judgment of Paris in 2006." },
  { c: "Tannat, brought by Basque settlers, is mostly grown in this department surrounding a South American capital.", a: "Canelones, Uruguay", lat: -34.52, lng: -56.28, f: "Tannat was brought to Uruguay by Basque settlers in the 19th century." },
  { c: "Mourvèdre makes powerful reds and serious rosé in this Mediterranean fishing port.", a: "Bandol, France", lat: 43.14, lng: 5.75, f: "Bandol reds must spend at least 18 months in oak." },
  { c: "This sunny Riesling region is threaded by an 85 km 'Wine Route' that ends at a gate on the Alsace border.", a: "Pfalz, Germany", lat: 49.35, lng: 8.15, f: "Bad Dürkheim in the Pfalz hosts what is billed as the world's largest wine festival." },
  { c: "The shallow lake by this town breeds noble rot; its country's wine trade was rocked by a 1985 antifreeze scandal.", a: "Rust, Burgenland, Austria", lat: 47.8, lng: 16.67, f: "The scandal led Austria to adopt some of the strictest wine laws in the world." },
  { c: "This valley is known for Carmenère and the Apalta hillside.", a: "Colchagua Valley, Chile", lat: -34.65, lng: -71.2, f: "The valley's wine hub is the town of Santa Cruz." },
  { c: "This valley makes bone-dry, lime-scented Riesling, and its winemakers switched to screw caps together in 2000.", a: "Clare Valley, Australia", lat: -33.83, lng: 138.61, f: "Clare Riesling makers moved to screw caps together in 2000." },
  { c: "This small Pinot Noir village has streets laid out in the shape of a Union Jack.", a: "Martinborough, New Zealand", lat: -41.22, lng: 175.46, f: "It sits in the Wairarapa, about an hour's drive from Wellington." },
  { c: "Xinomavro, the 'acid-black' grape, makes an answer to Barolo around this town.", a: "Naoussa, Greece", lat: 40.63, lng: 22.07, f: "Naoussa was one of the first appellations registered in Greece, in 1971." },
  { c: "The 'black wine' of this town on the river Lot is the original home of Malbec.", a: "Cahors, France", lat: 44.45, lng: 1.44, f: "Locally, Malbec is known as Côt or Auxerrois." },
  { c: "Cannonau from this island is often credited for the longevity of locals in its 'blue zone'.", a: "Sardinia, Italy", lat: 40.1, lng: 9.3, r: 100, f: "Cannonau is the same grape as Grenache." },
  { c: "Centred on Fredericksburg, a town founded by German settlers, this is one of the most visited wine regions in the US.", a: "Texas Hill Country", lat: 30.27, lng: -98.87, r: 80, f: "Texas is among the largest wine-producing states in the US." },
  { c: "Thomas Jefferson tried and failed for decades to grow European vines at this estate.", a: "Monticello, Virginia", lat: 38.01, lng: -78.45, f: "Jefferson's vineyards were finally replanted with European vines in the 1980s." },
  { c: "This strip of land between two Great Lakes makes much of the world's icewine.", a: "Niagara Peninsula, Canada", lat: 43.15, lng: -79.3, f: "Icewine grapes must be picked frozen, at -8°C or colder." },
  { c: "At the foot of the Helan Mountains, this region buries its vines every winter to survive the cold.", a: "Ningxia, China", lat: 38.5, lng: 106.0, r: 100, f: "A Ningxia red won a top international trophy at the Decanter awards in 2011." },
  { c: "The pink-skinned Koshu grape is grown in this prefecture in the shadow of a famous volcano.", a: "Yamanashi, Japan", lat: 35.66, lng: 138.73, f: "Koshu is thought to have arrived in Japan along the Silk Road about a thousand years ago." },
  { c: "The last Tsar's winery at Massandra, with its vast cellar of old bottles, sits on this Black Sea peninsula.", a: "Massandra, Crimea", lat: 44.52, lng: 34.19, r: 60, f: "Massandra's collection holds bottles dating back to the 18th century." },
  { c: "The cellars of Mileștii Mici hold the Guinness record for the largest wine collection, in about 200 km of tunnels. Where are they?", a: "Mileștii Mici, Moldova", lat: 46.92, lng: 28.82, r: 60, f: "The tunnels are old limestone mines, and visitors tour them by car." },
  { c: "On this volcanic island, each vine grows in its own pit dug into black ash.", a: "Lanzarote, Spain", lat: 28.97, lng: -13.7, f: "Low stone walls around each pit shelter the vine from the trade winds." },
  { c: "These UNESCO-listed vineyard terraces drop steeply into a large Alpine lake.", a: "Lavaux, Switzerland", lat: 46.49, lng: 6.74, f: "The main grape here is Chasselas, and the Swiss drink nearly all of it themselves." },
  { c: "On this mid-Atlantic island, vines grow inside thousands of tiny black lava-stone enclosures.", a: "Pico, Azores", lat: 38.5, lng: -28.4, f: "Laid end to end, the walls would stretch for thousands of kilometres." },
  { c: "Sassicaia, the original 'Super Tuscan', comes from this coastal village.", a: "Bolgheri, Italy", lat: 43.23, lng: 10.61, f: "Sassicaia was first sold as a humble 'table wine' because it broke the local rules." },
  { c: "Monks near this town claim to have made sparkling wine in 1531, long before Champagne.", a: "Limoux, France", lat: 43.05, lng: 2.22, f: "The wine is Blanquette de Limoux, from the Mauzac grape." },
  { c: "A cave here held the oldest known winery, about 6,100 years old.", a: "Areni, Armenia", lat: 39.73, lng: 45.2, r: 80, f: "The same cave also yielded the world's oldest known leather shoe." },
  // FXMUSA brand clues (b = brand; two clues about one brand never share a day)
  { b: "Gratien & Meyer", c: "Gratien & Meyer ages its Loire sparkling wines in about 5 km of cellars carved into tuffeau stone beneath this town.", a: "Saumur, France", lat: 47.26, lng: -0.08, f: "The cellars look out over the Loire, and the house has made sparkling wine here since 1864." },
  { b: "Pertinace", c: "Pertinace, a growers' winery founded in 1973, makes Barbaresco in this small Langhe village.", a: "Treiso, Piedmont", lat: 44.69, lng: 8.09, f: "Its 17 grower members farm about 100 hectares of vineyards between them." },
  { b: "Vionta", c: "Vionta Albariño is made in Meaño, in this Atlantic valley often called the birthplace of Albariño.", a: "Val do Salnés, Rías Baixas, Spain", lat: 42.45, lng: -8.78, f: "The vineyards feel the cool influence of the Ría de Arousa and the Atlantic Ocean." },
  { b: "Henkell Freixenet", c: "Mionetto, Freixenet and Alfred Gratien all belong to the Henkell Freixenet group, headquartered in this German city on the Rhine.", a: "Wiesbaden, Germany", lat: 50.08, lng: 8.24, f: "Henkell bought Mionetto in 2008 and took a majority stake in Freixenet in 2018." },
];

const T4 = [
  { c: "Mencía is the star grape of this region on the pilgrim route to Santiago de Compostela.", a: "Bierzo, Spain", lat: 42.6, lng: -6.72, f: "Pilgrims on the Camino walk straight through Bierzo's vineyards." },
  { c: "Aglianico makes the 'Barolo of the South' around this hill village.", a: "Taurasi, Italy", lat: 40.96, lng: 14.99, f: "Aglianico is thought to have been brought to Italy by ancient Greeks." },
  { c: "Pinot Noir thrives in this Patagonian river valley, one of the world's southernmost wine regions.", a: "Río Negro, Argentina", lat: -39.03, lng: -67.58, r: 100, f: "The valley was made farmable by irrigation canals dug in the 19th century." },
  { c: "In this Alpine valley, Nebbiolo goes by the name Chiavennasca.", a: "Valtellina, Italy", lat: 46.17, lng: 9.87, f: "Its dry-stone terraces run for roughly 2,500 km." },
  { c: "Near the mouth of a great river, this region makes the classic oyster wine, aged 'sur lie'.", a: "Muscadet (Nantes), France", lat: 47.15, lng: -1.4, f: "The grape is Melon de Bourgogne, which originally came from Burgundy." },
  { c: "Tannat's original homeland is this village, where micro-oxygenation was invented to soften the wines.", a: "Madiran, France", lat: 43.55, lng: -0.06, f: "Tannat is among the grapes richest in procyanidins." },
  { c: "The modern 'orange wine' movement was born in this village, which sits right on a national border.", a: "Oslavia, Friuli, Italy", lat: 45.97, lng: 13.62, f: "Winemaker Josko Gravner switched to Georgian clay qvevri here in the early 2000s." },
  { c: "This hilly region is famous for Sauvignon Blanc and dark green pumpkin-seed oil.", a: "South Styria, Austria", lat: 46.7, lng: 15.55, f: "Wooden wind-rattles called Klapotetz scare birds from the vines here." },
  { c: "Wines from the region around Würzburg come in a flat, round-bellied bottle called a Bocksbeutel.", a: "Franken, Germany", lat: 49.79, lng: 9.94, f: "Franken's signature grape is Silvaner." },
  { c: "This tiny Pinot Noir valley was devastated by floods in July 2021.", a: "Ahr, Germany", lat: 50.54, lng: 7.1, f: "After the flood, winemakers across Germany sold mud-caked 'flood wine' bottles to raise funds." },
  { c: "'Bull's Blood' is named for a legend from the 1552 siege of this town.", a: "Eger, Hungary", lat: 47.9, lng: 20.37, f: "Defenders' beards stained with red wine supposedly convinced the attackers they drank bull's blood." },
  { c: "The world's oldest living grapevine, more than 400 years old, still fruits on a house front in this city.", a: "Maribor, Slovenia", lat: 46.56, lng: 15.65, f: "The vine yields only enough for about a hundred tiny bottles a year." },
  { c: "DNA testing in 2001 traced Zinfandel's origin to a nearly extinct grape near this coastal town.", a: "Kaštela, Croatia", lat: 43.55, lng: 16.35, f: "The grape is called Crljenak Kaštelanski, or Tribidrag." },
  { c: "Zibibbo grapes are dried into sweet passito on this windswept island, which is closer to Africa than to its own mainland.", a: "Pantelleria, Italy", lat: 36.8, lng: 11.98, f: "The island's low bush-vine training is on UNESCO's intangible heritage list." },
  { c: "In this fishing town, slightly fizzy Txakoli is poured from a great height.", a: "Getaria, Spain", lat: 43.3, lng: -2.2, f: "Getaria was also the home of Juan Sebastián Elcano, who completed the first circumnavigation of the globe." },
  { c: "In this tiny coastal region, ungrafted vines grow in beach sand that phylloxera could not cross.", a: "Colares, Portugal", lat: 38.8, lng: -9.45, f: "The main grape is the rare red Ramisco." },
  { c: "Its name means 'heaven and earth'; this valley behind the whale-watching town of Hermanus grows Pinot Noir.", a: "Hemel-en-Aarde, South Africa", lat: -34.4, lng: 19.2, f: "Hamilton Russell pioneered wine here in the 1970s." },
  { c: "This old gold-rush town makes some of the world's richest fortified Muscats.", a: "Rutherglen, Australia", lat: -36.05, lng: 146.46, f: "The oldest tier, labelled Rare, averages more than 20 years in barrel." },
  { c: "A ferry ride from its country's largest city, this island is known for Bordeaux-style reds.", a: "Waiheke Island, New Zealand", lat: -36.8, lng: 175.1, f: "The island's first vineyard was planted in the late 1970s." },
  { c: "Vineyards sit about 1,400 metres up around the peach-growing town of Palisade.", a: "Grand Valley, Colorado", lat: 39.11, lng: -108.35, f: "The Colorado River runs through the valley beneath the Book Cliffs." },
  { c: "Merlot and Cabernet Franc grow on this slender prong of land, where potatoes were once the main crop.", a: "North Fork, Long Island", lat: 41.0, lng: -72.5, f: "The first commercial vineyard here was planted in 1973 on a former potato farm." },
  { c: "Growers in this lakeside county, named after a prince, bury their vines under soil each winter.", a: "Prince Edward County, Canada", lat: 43.95, lng: -77.2, f: "The practice is called hilling up, and protects buds from deep frost." },
  { c: "Italian immigrants founded a sparkling wine heartland in these highlands around Bento Gonçalves.", a: "Serra Gaúcha, Brazil", lat: -29.17, lng: -51.52, f: "The region is best known for sparkling wine." },
  { c: "This city's vineyards, at up to 2,000 metres, also supply the grape spirit singani.", a: "Tarija, Bolivia", lat: -21.53, lng: -64.73, f: "Singani is distilled from Muscat of Alexandria grapes." },
  { c: "This desert city is the capital of pisco production.", a: "Ica, Peru", lat: -14.07, lng: -75.73, f: "A natural oasis, Huacachina, sits among the sand dunes just outside town." },
  { c: "Changyu, a pioneering winery founded in 1892, is based in this port city.", a: "Yantai, China", lat: 37.5, lng: 121.4, f: "Changyu's founder, Zhang Bishi, made his fortune in Southeast Asia before coming home to make wine." },
  { c: "Sula Vineyards turned this city into its country's wine capital, with harvest in the middle of winter.", a: "Nashik, India", lat: 20.0, lng: 73.78, f: "Grapes here are harvested in winter, from January to March." },
  { c: "Vines grow on volcanic basalt on this disputed plateau above the Sea of Galilee.", a: "Golan Heights", lat: 33.0, lng: 35.75, f: "Vineyards here reach about 1,200 metres above sea level." },
  { c: "Wine is aged in caves carved from soft volcanic rock in this region of 'fairy chimneys'.", a: "Cappadocia, Turkey", lat: 38.63, lng: 34.83, r: 60, f: "The local white grape is called Emir." },
  { c: "Its country's smallest town gives its name to a grape whose wine Winston Churchill reputedly ordered by the barrel.", a: "Melnik, Bulgaria", lat: 41.52, lng: 23.39, f: "Melnik has only a few hundred residents and is surrounded by sandstone pyramids." },
  // FXMUSA brand clues (b = brand; two clues about one brand never share a day)
  { b: "Gloria Ferrer", c: "José and Gloria Ferrer left this Mediterranean city in the early 1980s to start a sparkling wine estate in Sonoma.", a: "Barcelona, Spain", lat: 41.39, lng: 2.17, f: "They named the estate after Gloria rather than José." },
  { b: "Korbel", c: "More than half of all the brandy Korbel makes is drunk in this Midwestern state.", a: "Wisconsin, USA", lat: 44.5, lng: -89.8, r: 200, f: "Korbel's founders, three brothers from Bohemia, started their Sonoma winery in 1882." },
  { b: "Schloss Johannisberg", c: "Schloss Johannisberg's first Spätlese, in 1775, happened because a courier was late bringing harvest permission from the prince-abbot of this town.", a: "Fulda, Germany", lat: 50.55, lng: 9.68, f: "The late-picked grapes made such good wine that Spätlese (late harvest) became a style of its own." },
  { b: "Gratien & Meyer", c: "Gratien & Meyer takes its name partly from Jean-Albert Meyer, a young winemaker from this French region on the German border.", a: "Alsace, France", lat: 48.3, lng: 7.45, r: 80, f: "Meyer went into partnership with Alfred Gratien in Saumur in 1896." },
];

const T5 = [
  { c: "Horticulturist T.V. Munson shipped rootstocks from this town to help save France's vines from phylloxera.", a: "Denison, Texas", lat: 33.76, lng: -96.54, f: "France awarded Munson the Legion of Honour, and Denison is twinned with Cognac." },
  { c: "In his final exile, Napoleon had sweet Constantia wine shipped to this remote Atlantic island.", a: "Saint Helena", lat: -15.95, lng: -5.7, f: "He is said to have asked for a glass of it on his deathbed." },
  { c: "'Vin de Tahiti' is grown on this coral atoll, with two harvests a year.", a: "Rangiroa, French Polynesia", lat: -14.97, lng: -147.63, r: 80, f: "The grapes travel to the winery by boat across the lagoon." },
  { c: "A 'Grape Valley' lies in this desert depression, one of the lowest and hottest places in Asia.", a: "Turpan, Xinjiang, China", lat: 42.95, lng: 89.18, r: 70, f: "Vines here are watered by ancient underground channels called karez." },
  { c: "Legend (not DNA) links the Syrah grape to this Persian city, celebrated for wine by the poet Hafez.", a: "Shiraz, Iran", lat: 29.6, lng: 52.54, f: "DNA testing showed Syrah actually comes from south-eastern France." },
  { c: "Pottery jars about 7,000 years old with wine residue were dug up at Hajji Firuz Tepe in these mountains.", a: "Hajji Firuz Tepe, Zagros Mountains, Iran", lat: 37.0, lng: 45.47, r: 100, f: "The jars also contained tree resin, probably added as a preservative." },
  { c: "Wine bars called thermopolia and intact vineyards were preserved here by an eruption in AD 79.", a: "Pompeii, Italy", lat: 40.75, lng: 14.49, f: "Vineyards have been replanted inside the ruins using the ancient layout." },
  { c: "A museum in this city on the Rhine holds the world's oldest unopened bottle of wine, from about AD 325.", a: "Speyer, Germany", lat: 49.32, lng: 8.43, f: "The Roman bottle was sealed with wax and a layer of olive oil." },
  { c: "The town hall cellar in this port city holds a cask of Rhine wine from 1653.", a: "Bremen, Germany", lat: 53.08, lng: 8.81, f: "The Bremen Ratskeller has been serving wine since 1405." },
  { c: "Casa Madero, the oldest winery in the Americas, was founded in 1597 in this desert town.", a: "Parras de la Fuente, Mexico", lat: 25.44, lng: -102.18, f: "'Parras' means grapevines; the Spanish found wild vines growing here." },
  { c: "Norse explorers named their New World discovery 'Vinland'; their only confirmed settlement is on this island.", a: "L'Anse aux Meadows, Newfoundland", lat: 51.6, lng: -55.53, r: 150, f: "No wild grapes grow this far north, so the 'wine land' itself probably lay further south." },
  { c: "German settlers made this river town a wine capital before Prohibition, championing the Norton grape.", a: "Hermann, Missouri", lat: 38.7, lng: -91.44, f: "Before Prohibition, Missouri was one of the biggest wine-producing states in the US." },
  { c: "Missionary Samuel Marsden planted his adopted country's first grapevines here in 1819.", a: "Kerikeri, Bay of Islands, New Zealand", lat: -35.23, lng: 173.95, f: "New Zealand's first recorded wine was made nearby at Waitangi in the 1830s." },
  { c: "Shakespeare's characters drink 'Canary' wine, most of which came from this island.", a: "Tenerife, Canary Islands", lat: 28.3, lng: -16.55, f: "Many vines here are trained in long plaits called cordón trenzado." },
  { c: "Just eight degrees south of the equator, this holiday island harvests wine grapes year-round.", a: "Bali, Indonesia", lat: -8.2, lng: 114.9, r: 80, f: "The vines never go dormant, so one plant can be picked several times a year." },
  { c: "'New latitude' wines grow on the edge of this tropical national park, a few hours from a capital of ten million people.", a: "Khao Yai, Thailand", lat: 14.55, lng: 101.4, r: 70, f: "Elephants from the park occasionally wander through the vineyards." },
  { c: "Vineyards beside this Rift Valley lake are ringed with trenches to keep hippos out.", a: "Lake Ziway, Ethiopia", lat: 7.93, lng: 38.72, r: 70, f: "The vineyards were planted by the French Castel group and released their first wines in the 2010s." },
  { c: "A natural spring lets Neuras, one of the driest wineries on Earth, grow Shiraz on the edge of this desert.", a: "Neuras, Namib Desert, Namibia", lat: -24.47, lng: 16.23, r: 120, f: "The nearest town of any size is well over a hundred kilometres away." },
  { c: "Warm cooling water from the Olkiluoto nuclear power plant heats an experimental vineyard here.", a: "Olkiluoto, Finland", lat: 61.24, lng: 21.44, r: 100, f: "The plant's staff harvest the grapes for an in-house wine." },
  { c: "Malmsey wine takes its name from this rock fortress town.", a: "Monemvasia, Greece", lat: 36.69, lng: 23.05, f: "In Shakespeare's Richard III, the Duke of Clarence is drowned in a butt of malmsey." },
  { c: "In the Gospel of John, water was turned into wine at a wedding in this Galilean village.", a: "Cana (Kafr Kanna), Galilee", lat: 32.75, lng: 35.34, f: "Several villages claim to be the biblical Cana; Kafr Kanna is the traditional favourite." },
  { c: "A tiny working vineyard survives on a hill inside this capital city, a short walk from the Sacré-Cœur.", a: "Montmartre, Paris", lat: 48.89, lng: 2.34, f: "Its few hundred bottles are auctioned for charity every year." },
  { c: "This capital has hundreds of hectares of vineyards inside its city limits, served in taverns called Heurigen.", a: "Vienna, Austria", lat: 48.25, lng: 16.35, f: "Its traditional field blend is called Wiener Gemischter Satz." },
  { c: "On this Atlantic island, vines are planted in the ash inside an active volcano's crater.", a: "Fogo, Cape Verde", lat: 14.95, lng: -24.35, f: "An eruption in 2014 buried the village winery, which was rebuilt." },
  { c: "French colonists left a wine tradition in this cool highland resort town in Southeast Asia.", a: "Da Lat, Vietnam", lat: 11.94, lng: 108.44, f: "Da Lat sits about 1,500 metres up and is known as the City of Eternal Spring." },
  { c: "A winery on the slopes of Haleakalā is famous for pineapple wine.", a: "Maui, Hawaii", lat: 20.65, lng: -156.4, f: "The ranch once hosted Hawaii's King Kalākaua." },
  { c: "On this island, the UNESCO-listed Stari Grad Plain keeps vineyard plots laid out by Greeks in the 4th century BC.", a: "Hvar, Croatia", lat: 43.18, lng: 16.6, f: "The plots are still divided by the original dry-stone walls." },
  { c: "According to Genesis, Noah planted a vineyard after the ark came to rest on this mountain.", a: "Mount Ararat, Turkey", lat: 39.7, lng: 44.3, r: 80, f: "Noah is also the Bible's first recorded case of having one glass too many." },
  { c: "Napoleon's first exile was on this island, known for sweet red Aleatico.", a: "Elba, Italy", lat: 42.78, lng: 10.27, f: "He stayed less than a year before escaping back to France." },
  { c: "The rare white grape Kéknyelű grows on a volcanic hill on the north shore of Central Europe's largest lake.", a: "Badacsony, Lake Balaton, Hungary", lat: 46.8, lng: 17.5, f: "Kéknyelű means 'blue-stalked'." },
  // FXMUSA brand clues (b = brand; two clues about one brand never share a day)
  { b: "Korbel", c: "Before their winery, the Korbel brothers launched a satirical weekly called The Wasp in this city in 1876.", a: "San Francisco, California", lat: 37.77, lng: -122.42, f: "The brothers had come to California from Bohemia." },
  { b: "Pertinace", c: "Pertinace is named after the Roman emperor Pertinax, born in 126 AD in this Piedmont town, now famous for truffles.", a: "Alba, Piedmont", lat: 44.7, lng: 8.03, f: "Pertinax ruled Rome for less than three months, in 193 AD." },
  { b: "Schloss Johannisberg", c: "Schloss Johannisberg was given to Prince Metternich in 1816 as a reward for his work at a peace congress held in this capital.", a: "Vienna, Austria", lat: 48.21, lng: 16.37, f: "In return, the Habsburgs claimed a tenth of the estate's yield every year." },
  { b: "Alfred Gratien", c: "In 1864, aged 23, Alfred Gratien set up his first sparkling wine business in this Loire town, before adding a Champagne house.", a: "Saumur, France", lat: 47.26, lng: -0.08, f: "That Loire business is today's Gratien & Meyer, sister house to Champagne Alfred Gratien." },
];

const TIERS = [T1, T2, T3, T4, T5];
const DAYS_IN_BANK = T1.length;

// Every tier is shuffled separately, using a fixed seed so all players get the
// same order. Each pass through the bank is shuffled differently, so when the
// game loops the clues come back in new combinations. Day N always gets one
// clue from every tier, easiest first.
function shuffledOrder(length, seed) {
  let s = (seed * 2654435761) >>> 0;
  const rand = () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let x = Math.imul(s ^ (s >>> 15), 1 | s);
    x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
  const order = Array.from({ length }, (_, n) => n);
  for (let n = length - 1; n > 0; n--) {
    const k = Math.floor(rand() * (n + 1));
    [order[n], order[k]] = [order[k], order[n]];
  }
  return order;
}

// Two answers on the same day should not be neighbours, or one clue would
// give the other away. The same goes for two clues about one brand. After
// shuffling, any such pair is swapped apart.
const MIN_KM_APART = 300;

function kmBetween(p, q) {
  const r = Math.PI / 180;
  const h = Math.sin((q.lat - p.lat) * r / 2) ** 2 +
    Math.cos(p.lat * r) * Math.cos(q.lat * r) * Math.sin((q.lng - p.lng) * r / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.min(1, Math.sqrt(h)));
}

const tooAlike = (p, q) => kmBetween(p, q) < MIN_KM_APART || (p.b && p.b === q.b);

// Builds one pass: a list of days, each with one clue per tier.
//   tiers    = the clue lists to draw from
//   seedFor  = (tier number) => shuffle seed
//   arrange  = optional (order, tier number) => order, to adjust a tier's
//              order after shuffling
//   pinned   = optional (tier number) => true if that tier's first day must
//              stay exactly as arranged
function buildPass(tiers, seedFor, arrange, pinned) {
  const length = tiers[0].length;
  const days = Array.from({ length }, () => []);
  const clash = (clue, day, upTo) => days[day].slice(0, upTo).some((c) => tooAlike(c, clue));
  tiers.forEach((tier, t) => {
    let order = shuffledOrder(length, seedFor(t));
    if (arrange) order = arrange(order, t);
    const fixed = (day) => day === 0 && pinned && pinned(t);
    for (let i = 0; i < length; i++) {
      if (fixed(i) || !clash(tier[order[i]], i, t)) continue;
      // Look for a swap partner nearby first, so clues stay roughly where the shuffle put them.
      for (let step = 1; step < length; step++) {
        const j = (i + step) % length;
        if (fixed(j)) continue;
        if (!clash(tier[order[j]], i, t) && !clash(tier[order[i]], j, t)) {
          [order[i], order[j]] = [order[j], order[i]];
          break;
        }
      }
    }
    order.forEach((n, i) => days[i].push(tier[n]));
  });
  return days;
}

// ---- Original schedule: puzzles #1 to #6 used the first 30 clues of each tier.
// Kept as it was so those puzzles never change.
const ORIGINAL_SIZE = 30;
const ORIGINAL_TIERS = TIERS.map((tier) => tier.slice(0, ORIGINAL_SIZE));
let originalDays = null;
function originalSchedule() {
  if (originalDays) return originalDays;
  const days = Array.from({ length: ORIGINAL_SIZE }, () => []);
  const clash = (clue, day, upTo) => days[day].slice(0, upTo).some((c) => kmBetween(c, clue) < MIN_KM_APART);
  ORIGINAL_TIERS.forEach((tier, t) => {
    const order = shuffledOrder(tier.length, 1202 + t);
    for (let i = 0; i < ORIGINAL_SIZE; i++) {
      if (!clash(tier[order[i]], i, t)) continue;
      for (let j = 0; j < ORIGINAL_SIZE; j++) {
        if (j !== i && !clash(tier[order[j]], i, t) && !clash(tier[order[i]], j, t)) {
          [order[i], order[j]] = [order[j], order[i]];
          break;
        }
      }
    }
    order.forEach((n, i) => days[i].push(tier[n]));
  });
  return (originalDays = days);
}

// ---- Current schedule: starts with puzzle #7, when the brand clues joined.
const NEW_FROM_DAY = 7;
// Puzzle #7 opens with these three brand clues (one each from tiers 1 to 3).
const OPENING_ANSWERS = ["Valdobbiadene, Italy", "Carneros, California", "Saumur, France"];

const passCache = {};
function scheduleForPass(pass) {
  if (passCache[pass]) return passCache[pass];
  const seedFor = (t) => 2026 + pass * TIERS.length + t;
  if (pass > 0) return (passCache[pass] = buildPass(TIERS, seedFor));

  // First pass only: clues already played in puzzles #1 to #6 go to the back
  // of the queue, and puzzle #7 gets its three chosen brand clues.
  const played = new Set();
  for (let d = 0; d < NEW_FROM_DAY - 1; d++) originalSchedule()[d].forEach((c) => played.add(c));
  const arrange = (order, t) => {
    const tier = TIERS[t];
    const fresh = order.filter((n) => !played.has(tier[n]));
    const seen = order.filter((n) => played.has(tier[n]));
    const out = fresh.concat(seen);
    const want = OPENING_ANSWERS[t];
    if (want) {
      const at = out.findIndex((n) => tier[n].a === want && tier[n].b);
      if (at > 0) out.unshift(out.splice(at, 1)[0]);
    }
    return out;
  };
  return (passCache[pass] = buildPass(TIERS, seedFor, arrange, (t) => !!OPENING_ANSWERS[t]));
}

function cluesForDay(dayNumber) {
  const day = Math.max(1, dayNumber);
  if (day < NEW_FROM_DAY) return originalSchedule()[day - 1];
  const d = day - NEW_FROM_DAY;
  return scheduleForPass(Math.floor(d / DAYS_IN_BANK))[d % DAYS_IN_BANK];
}

if (typeof module !== "undefined") module.exports = { TIERS, cluesForDay, DAYS_IN_BANK, tooAlike, NEW_FROM_DAY };
