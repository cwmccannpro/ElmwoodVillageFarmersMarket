/* ============================================================
   VENDOR DIRECTORY
   ------------------------------------------------------------
   Each vendor is one object. To add a vendor, copy a block and
   edit it. To remove one, delete its block.

   category — one of:
     "produce"   → Produce & Farms
     "bakery"    → Bakery
     "dairy"     → Dairy & Creamery
     "drinks"    → Drinks
     "specialty" → Specialty Foods
     "other"     → Other

   rotating — true for wineries/breweries/distilleries that
               appear on a rotating weekly basis.
   featured — true to show on the home page preview.
   art      — placeholder art style until you add real photos:
              "greens" | "tomato" | "bread" | "dairy" | "berry" |
              "flowers" | "honey" | "drink"
   photo    — optional: path to a real image, e.g.
              "images/vendors/breadhive.jpg". When set, it
              replaces the placeholder art automatically.

   NOTE: Several entries below are placeholder vendors so the
   grid shows the full ~38-stall market. Swap them for the real
   vendor list as you collect names and blurbs.
   ============================================================ */

const VENDOR_CATEGORIES = {
  produce: "Produce & Farms",
  bakery: "Bakery",
  dairy: "Dairy & Creamery",
  drinks: "Drinks",
  specialty: "Specialty Foods",
  other: "Other",
};

const VENDORS = [
  // ---- Produce & Farms ----
  { name: "Charlie's Greenhouses", category: "produce", art: "flowers", featured: true,
    blurb: "Bedding plants, hanging baskets, herbs, and vegetable starts grown in their own greenhouses." },
  { name: "Willow Creek Farm", category: "produce", art: "greens",
    blurb: "Certified-organic vegetables picked the morning of the market. (Placeholder — swap for real vendor.)" },
  { name: "Sunset Valley Orchards", category: "produce", art: "berry",
    blurb: "Apples, stone fruit, and fresh-pressed cider from the Niagara fruit belt. (Placeholder.)" },
  { name: "Green Heron Growers", category: "produce", art: "greens",
    blurb: "Pasture-raised chicken, grass-fed beef, and log-grown shiitake mushrooms." },
  { name: "Bidwell Bounty Farm", category: "produce", art: "tomato",
    blurb: "Heirloom tomatoes, peppers, and summer vegetables from a small family plot. (Placeholder.)" },
  { name: "Root Down Farm", category: "produce", art: "greens",
    blurb: "Storage crops, salad greens, and root vegetables grown with no-till methods. (Placeholder.)" },
  { name: "Four Winds Flower Farm", category: "produce", art: "flowers",
    blurb: "Seasonal cut-flower bouquets, dahlias, and dried arrangements. (Placeholder.)" },
  { name: "Maple Ridge Sugarworks", category: "produce", art: "honey",
    blurb: "Maple syrup, maple cream, and candy from a fourth-generation sugarbush. (Placeholder.)" },
  { name: "Prospect Hill Produce", category: "produce", art: "tomato",
    blurb: "Sweet corn, squash, and melons through the height of summer. (Placeholder.)" },
  { name: "Stone Barn Berry Farm", category: "produce", art: "berry",
    blurb: "Strawberries, blueberries, and raspberries — picked ripe, never shipped. (Placeholder.)" },
  { name: "Heritage Acres Poultry & Eggs", category: "produce", art: "dairy",
    blurb: "Free-range eggs and pastured poultry from heritage breeds. (Placeholder.)" },
  { name: "Niagara Fruit Belt Orchards", category: "produce", art: "berry",
    blurb: "Peaches, plums, cherries, and pears as each crop comes into season. (Placeholder.)" },
  { name: "Two Sisters Herb Farm", category: "produce", art: "greens",
    blurb: "Culinary and medicinal herbs, potted and fresh-cut. (Placeholder.)" },

  // ---- Bakery ----
  { name: "BreadHive Bakery", category: "bakery", art: "bread", featured: true,
    blurb: "Worker-owned Buffalo bakery known for naturally leavened sourdough, bagels, and soft pretzels." },
  { name: "Golden Hour Bakehouse", category: "bakery", art: "bread",
    blurb: "Croissants, morning buns, and seasonal fruit galettes. (Placeholder.)" },
  { name: "Elm Street Sourdough", category: "bakery", art: "bread",
    blurb: "Small-batch country loaves milled from New York State grain. (Placeholder.)" },
  { name: "Sweet Meadow Pies", category: "bakery", art: "berry",
    blurb: "Hand pies and full-size fruit pies that follow the harvest. (Placeholder.)" },
  { name: "Crust & Crumb", category: "bakery", art: "bread",
    blurb: "Cookies, scones, and gluten-free baked goods. (Placeholder.)" },

  // ---- Dairy & Creamery ----
  { name: "Eden Valley Creamery", category: "dairy", art: "dairy", featured: true,
    blurb: "Farmstead cheeses aged on-site in Eden, NY — from fresh curds to sharp aged wheels." },
  { name: "First Light Farm & Creamery", category: "dairy", art: "dairy",
    blurb: "Goat's-milk chèvre, feta, and yogurt from a grass-based dairy." },
  { name: "Painted Meadow Chèvre", category: "dairy", art: "dairy",
    blurb: "Fresh and marinated goat cheeses in seasonal flavors. (Placeholder.)" },
  { name: "Snowbelt Butter Co.", category: "dairy", art: "dairy",
    blurb: "Cultured butter and crème fraîche churned in small batches. (Placeholder.)" },

  // ---- Drinks ----
  { name: "21 Brix Winery", category: "drinks", art: "drink", featured: true, rotating: true,
    blurb: "Estate wines from the Lake Erie grape belt — rieslings, dry reds, and famous grape pie." },
  { name: "Steamworks Coffee", category: "drinks", art: "drink",
    blurb: "Small-batch roasted coffee, hot and by the bag, roasted right in Western New York." },
  { name: "Freewheel Brewing", category: "drinks", art: "drink", rotating: true,
    blurb: "Neighborhood craft brewery pouring seasonal cans. (Placeholder.)" },
  { name: "Lakeshore Ciderworks", category: "drinks", art: "drink", rotating: true,
    blurb: "Hard cider pressed from Niagara County apples. (Placeholder.)" },
  { name: "Black Rock Distilling", category: "drinks", art: "drink", rotating: true,
    blurb: "Grain-to-glass spirits distilled from local grain. (Placeholder.)" },
  { name: "Chai & Co.", category: "drinks", art: "honey",
    blurb: "Loose-leaf teas and fresh-brewed chai concentrate. (Placeholder.)" },

  // ---- Specialty Foods ----
  { name: "Bidwell Bee Co.", category: "specialty", art: "honey",
    blurb: "Raw wildflower honey, comb, and beeswax candles from city and country hives. (Placeholder.)" },
  { name: "Olde World Pierogi", category: "specialty", art: "bread",
    blurb: "Hand-pinched pierogi in classic and seasonal fillings — a Buffalo tradition. (Placeholder.)" },
  { name: "Queen City Kimchi", category: "specialty", art: "tomato",
    blurb: "Small-batch kimchi, krauts, and fermented hot sauce. (Placeholder.)" },
  { name: "Parkway Pasta Co.", category: "specialty", art: "bread",
    blurb: "Fresh-cut pasta and filled ravioli made with local eggs. (Placeholder.)" },
  { name: "Salt & Smoke Charcuterie", category: "specialty", art: "tomato",
    blurb: "Cured meats and sausages from pasture-raised WNY pork. (Placeholder.)" },
  { name: "Luna's Salsa & Hot Sauce", category: "specialty", art: "tomato",
    blurb: "Salsas and hot sauces built on market-vendor peppers and tomatoes. (Placeholder.)" },
  { name: "Great Lakes Granola", category: "specialty", art: "honey",
    blurb: "Honey-sweetened granolas and oat mixes baked weekly. (Placeholder.)" },

  // ---- Other ----
  { name: "Barkwell's Best", category: "other", art: "bread",
    blurb: "Oven-baked dog treats made from human-grade ingredients. (Placeholder.)" },
  { name: "Elmwood Suds", category: "other", art: "flowers",
    blurb: "Goat's-milk soaps and balms scented with garden botanicals. (Placeholder.)" },
  { name: "Village Wool & Fiber", category: "other", art: "flowers",
    blurb: "Hand-dyed yarn and felted goods from their own flock. (Placeholder.)" },
];
