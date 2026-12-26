// GrapeTap party pack: clues used only by party mode (index.html?party).
// None of these answers appear in the daily bank in clues.js, so they are new
// to everyone at the table. Same fields as the daily clues (c, a, lat, lng, r, f).
// Four groups: easy, medium, picture and hard. A 5-clue game takes 2, 1, 1 and 1 of them;
// a 10-clue game takes 3, 3, 2 and 2. Clues already used on this device are skipped
// until a group runs out.
// Picture clues add: img = the photo in pics/, credit = who took it and its licence.

const PARTY_EASY = [
  { c: "Napa's next-door neighbour: California's Bear Flag was first raised on this town's plaza in 1846.", a: "Sonoma, California", lat: 38.29, lng: -122.46, f: "Buena Vista, founded here in 1857, calls itself California's oldest premium winery." },
  { c: "Frascati, the easy-drinking white, grows in the hills just outside this capital city.", a: "Rome, Italy", lat: 41.9, lng: 12.5, f: "Frascati's vineyards start about 20 km from the Colosseum, and the wine has been poured in the city's trattorias for centuries." },
  { c: "The Bellini, sparkling wine with white peach, was invented at Harry's Bar in this city of canals.", a: "Venice, Italy", lat: 45.44, lng: 12.33, f: "Giuseppe Cipriani created it in 1948 and named it after the painter Giovanni Bellini, whose pinks matched the drink." },
  { c: "South Africa's oldest wine estate, founded in 1685, lies in the suburbs of this city beneath Table Mountain.", a: "Cape Town (Constantia), South Africa", lat: -33.95, lng: 18.42, r: 60, f: "Constantia's sweet wine was a favourite of Napoleon in exile and gets a mention in Jane Austen's Sense and Sensibility." },
  { c: "Penfolds, maker of Grange, was founded in 1844 on the edge of this South Australian capital.", a: "Adelaide, Australia", lat: -34.93, lng: 138.6, r: 60, f: "Bosses ordered winemaker Max Schubert to stop making Grange in 1957. He carried on in secret for three vintages." },
  { c: "Berry Bros. & Rudd has sold wine from the same shop at No. 3 St James's Street in this city since 1698.", a: "London, England", lat: 51.5, lng: -0.13, f: "Customers have long been weighed on the shop's giant coffee scales. Lord Byron was one of them." },
  { c: "Napoleon was born on this French island, where the local grapes include Nielluccio and Sciaccarellu.", a: "Corsica, France", lat: 42.15, lng: 9.1, r: 90, f: "Nielluccio turns out to be the same grape as Tuscany's Sangiovese." },
  { c: "Primitivo, a dark and jammy red, comes from this region: the heel of Italy's boot.", a: "Puglia, Italy", lat: 40.5, lng: 17.6, r: 110, f: "DNA tests in the 1990s showed Primitivo and California's Zinfandel are the same grape." },
  { c: "Count Dracula's home region is real, and it grows crisp whites from grapes such as Fetească Regală.", a: "Transylvania, Romania", lat: 46.2, lng: 24.2, r: 130, f: "In Bram Stoker's novel, the Count serves his guest a local wine called Golden Mediasch." },
  { c: "Navarra's rosado is poured freely in this city each July during the running of the bulls.", a: "Pamplona, Navarra, Spain", lat: 42.82, lng: -1.64, r: 60, f: "Not far away, a winery on the Camino de Santiago runs a wall fountain that gives pilgrims free red wine." },
  { c: "Lambrusco, the fizzy red, comes from around this Italian city better known for balsamic vinegar and Ferrari.", a: "Modena, Italy", lat: 44.65, lng: 10.93, f: "In the early 1980s Lambrusco was America's best-selling imported wine." },
  { c: "On Greece's largest island, the Minoans were pressing grapes some 3,500 years ago.", a: "Crete, Greece", lat: 35.24, lng: 24.9, r: 120, f: "A stone wine press found at Vathypetro on the island is among the oldest known in Europe." },
];

const PARTY_MEDIUM = [
  { c: "A fortified wine that often ends up in the frying pan is named after this port on Sicily's western tip.", a: "Marsala, Sicily", lat: 37.8, lng: 12.44, f: "English merchant John Woodhouse began fortifying it in 1773 so it would survive the voyage home. Nelson later ordered it for his fleet." },
  { c: "Lafite, Latour and Mouton, three of Bordeaux's five first growths, all sit in this one village on the Gironde.", a: "Pauillac, France", lat: 45.2, lng: -0.75, f: "Mouton was only promoted to first growth in 1973, the one change ever made to the top rank of the 1855 list." },
  { c: "Autumn mists bring 'noble rot' to this village south of Bordeaux, home of Château d'Yquem.", a: "Sauternes, France", lat: 44.53, lng: -0.34, f: "Yields are tiny: Yquem is said to make about one glass of wine per vine." },
  { c: "Every November, barrels are auctioned for charity at a medieval hospital with a patterned tile roof in this Burgundy town.", a: "Beaune, France", lat: 47.02, lng: 4.84, f: "The Hospices de Beaune was founded in 1443 as a hospital for the poor and has held its wine auction since 1859." },
  { c: "Tutankhamun was buried in this valley with wine jars labelled with the vintage year, the estate and the winemaker's name.", a: "Valley of the Kings, Egypt", lat: 25.74, lng: 32.6, r: 60, f: "Chemical tests on the residue show the young king was sent off with both red and white wine." },
  { c: "The castle in this German university town holds one of the world's biggest wine barrels, built in 1751 to hold about 220,000 litres.", a: "Heidelberg, Germany", lat: 49.41, lng: 8.72, f: "The Heidelberg Tun is so large that a dance floor was built on top of it." },
  { c: "Don Quixote's windmill country is also the largest stretch of vineyards on Earth.", a: "La Mancha, Spain", lat: 39.3, lng: -3.0, r: 120, f: "Its white Airén was for decades the most widely planted wine grape in the world, though few drinkers know the name." },
  { c: "Before Napa, California's wine trade was centred on this city; its first commercial vineyard stood near today's Union Station.", a: "Los Angeles, California", lat: 34.05, lng: -118.24, r: 60, f: "Frenchman Jean-Louis Vignes planted it in the 1830s. The city's Vignes Street is named after him." },
  { c: "Europe's border-free travel zone is named after this Luxembourg wine village on the Moselle, where the deal was signed in 1985.", a: "Schengen, Luxembourg", lat: 49.47, lng: 6.37, f: "It was signed on a riverboat at the point where Luxembourg, France and Germany meet." },
  { c: "One of the world's most southerly wine regions, famous for Pinot Noir, surrounds the bungee-jumping town of Queenstown.", a: "Central Otago, New Zealand", lat: -45.03, lng: 169.2, r: 80, f: "The first vines here were planted in 1864 by a Frenchman who came for the gold rush." },
  { c: "Switzerland's biggest wine region lines the upper Rhône valley, in the same canton as the Matterhorn.", a: "Valais, Switzerland", lat: 46.25, lng: 7.45, r: 60, f: "Vineyards at Visperterminen climb to about 1,150 metres, among the highest in Europe." },
  { c: "Growers in these five cliffside fishing villages on the Italian Riviera haul their grapes up the terraces on tiny monorail trains.", a: "Cinque Terre, Italy", lat: 44.12, lng: 9.71, f: "The local treasure is Sciacchetrà, a rare sweet wine made from grapes dried after harvest." },
];

const PARTY_HARD = [
  { c: "In the 1950s this North African country was the biggest wine exporter in the world.", a: "Algeria", lat: 35.9, lng: 0.8, r: 350, f: "Most of it was shipped to France in bulk and quietly blended into pale French reds to give them colour and strength." },
  { c: "Mago, a farmer from this ancient city destroyed by Rome in 146 BC, wrote a winemaking manual so good that the Roman Senate had it translated.", a: "Carthage, Tunisia", lat: 36.85, lng: 10.32, r: 60, f: "It ran to 28 books and was about the only Carthaginian writing the Romans chose to save." },
  { c: "The singer of the rock band Tool makes wine in this former copper-mining ghost town on an Arizona mountainside.", a: "Jerome, Arizona", lat: 34.75, lng: -112.11, r: 60, f: "Maynard James Keenan's winery there is called Caduceus Cellars, and it stars in the 2010 documentary Blood into Wine." },
  { c: "Decades before California had vines, Spanish friars planted wine grapes in 1629 along this river in what is now New Mexico.", a: "Rio Grande Valley, New Mexico", lat: 34.06, lng: -106.89, r: 200, f: "Today the state is best known for sparkling wine: Gruet was started near Albuquerque by a family from Champagne." },
  { c: "The 'Mother Vine', a scuppernong grapevine thought to be about 400 years old, grows on this North Carolina island, site of the Lost Colony.", a: "Roanoke Island, North Carolina", lat: 35.9, lng: -75.67, r: 60, f: "The scuppernong is North Carolina's official state fruit." },
  { c: "In the 1840s America's first famous sparkling wine, made from Catawba grapes, came from the hills above this Ohio River city.", a: "Cincinnati, Ohio", lat: 39.1, lng: -84.51, r: 60, f: "The poet Longfellow liked Nicholas Longworth's fizz so much that he wrote an ode to it." },
  { c: "Tidal Bay, a crisp white, is the signature wine of this Canadian valley beside the bay with the world's highest tides.", a: "Annapolis Valley, Nova Scotia", lat: 45.08, lng: -64.37, r: 80, f: "The Bay of Fundy's tides can rise and fall by more than 15 metres." },
  { c: "Syrah with a splash of white Viognier is the recipe on this steep northern Rhône hillside, whose name means 'roasted slope'.", a: "Côte-Rôtie, France", lat: 45.49, lng: 4.81, f: "Its two best-known slopes, the Côte Brune and the Côte Blonde, are said to be named after a lord's dark-haired and fair-haired daughters." },
];

// Photos are from Wikimedia Commons, resized. Credits are shown with each answer.
const PARTY_PICTURES = [
  { img: "pics/san-gimignano.jpg", credit: "Chensiyuan, CC BY-SA 4.0", c: "This Tuscan hill town of medieval towers makes Vernaccia, the white that became Italy's very first DOC wine.", a: "San Gimignano, Tuscany", lat: 43.47, lng: 11.04, f: "Vernaccia di San Gimignano was given the first DOC in 1966. Fourteen of the town's towers are still standing." },
  { img: "pics/carcassonne.jpg", credit: "Chensiyuan, CC BY-SA 4.0", c: "This walled city stands in the middle of France's biggest wine region, the Languedoc.", a: "Carcassonne, France", lat: 43.21, lng: 2.36, f: "Languedoc-Roussillon grows more vines than the whole of Australia." },
  { img: "pics/positano.jpg", credit: "JeCCo, CC BY 4.0", c: "On this cliffside coast south of Naples, vines are trained on pergolas above the lemon groves.", a: "Amalfi Coast (Positano), Italy", lat: 40.63, lng: 14.49, f: "The local wines carry the Costa d'Amalfi name, from villages such as Furore, Ravello and Tramonti." },
  { img: "pics/pfalzgrafenstein.jpg", credit: "Jörg Braukmann, CC BY-SA 4.0", c: "This toll castle sits mid-river in a gorge lined with steep Riesling vineyards. Where on the river is it?", a: "Middle Rhine (Kaub), Germany", lat: 50.08, lng: 7.77, r: 60, f: "Pfalzgrafenstein was built in the 1300s to collect tolls from passing boats. It was never captured." },
  { img: "pics/ronda.jpg", credit: "Mark Gilbert, CC BY 3.0", c: "This bridge spans a deep gorge in an Andalusian town whose mountain vineyards make reds under the Sierras de Málaga name.", a: "Ronda, Spain", lat: 36.74, lng: -5.17, f: "The Puente Nuevo, or 'new bridge', was finished in 1793." },
  { img: "pics/reims.jpg", credit: "Gennadii Saus i Segura, CC BY-SA 4.0", c: "French kings were crowned in this cathedral, in a city that sits on miles of chalk Champagne cellars.", a: "Reims, France", lat: 49.25, lng: 4.03, f: "Houses such as Ruinart, Taittinger and Veuve Clicquot age their bottles in old chalk quarries dug beneath the city in Roman times." },
  { img: "pics/sirmione.jpg", credit: "Josep M. Gracia, CC BY-SA 4.0", c: "This moated castle guards a peninsula on Italy's largest lake, whose shores give us Lugana and Bardolino.", a: "Sirmione, Lake Garda, Italy", lat: 45.49, lng: 10.61, f: "Lugana is a white grown on the clay soils just south of the castle; Bardolino is a light red from the eastern shore." },
];

const PARTY_CLUES = [PARTY_EASY, PARTY_MEDIUM, PARTY_PICTURES, PARTY_HARD];

if (typeof module !== "undefined") module.exports = { PARTY_CLUES };
