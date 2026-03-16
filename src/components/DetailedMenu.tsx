import { motion } from 'motion/react';
import { useState } from 'react';

const foodMenu = [
  {
    category: "Starters",
    items: [
      { name: "Vegetable Tempura", price: "550", description: "Shan Tofu, Beetroot, Okra, Sweet Potato, Tamarind & Chili Dip" },
      { name: "Spinach Rice Paper Rolls with Brown Koji Umami Sauce", price: "550", description: "" },
      { name: "Pan-Seared Kashmiri Gucchi Mushrooms", price: "1400", description: "Pumpkin & Cashew Purée, Brahmi Pesto" },
      { name: "Crispy Garlic Baby Daikon", price: "550", description: "Spicy Shoyu Koji" },
      { name: "Lemon Chili Squid / Prawns", price: "650 / 750", description: "Lemongrass, Toasted Garlic, Brown Butter" },
      { name: "Tiger Prawn Ceviche", price: "750", description: "Rocket, Mango Ginger, Lime, Cherry Tomato" },
      { name: "Mahi Mahi Tataki / Tuna Sashimi", price: "650 / 850", description: "" },
      { name: "Fisherman's Tempura", price: "850", description: "Prawns, Fish, Squid, Tamarind & Chili Ponzu" },
      { name: "Kachin Chicken", price: "680", description: "Shiitake, Sawtooth Coriander, Lemon Basil, Spicy Jungle Sauce" },
      { name: "Black Scotch Egg", price: "550", description: "Pork Sausage, Black Sticky Rice, Coriander Oil" }
    ]
  },
  {
    category: "Salads",
    items: [
      { name: "Pickled Tea Leaf Salad", price: "550", description: "Roasted Nuts, Tomato, Garlic, Chili" },
      { name: "Bomras Tomato Salad", price: "450", description: "Tomato, Roasted Peanuts, Sesame, Crispy Ginger" },
      { name: "Grilled Aubergine", price: "550", description: "Toasted Coconut, Cashew, Thai Basil, Crispy Garlic" },
      { name: "Raw Papaya / Raw Mango Salad", price: "650 / 550", description: "Sesame, Birds Eye Chili (With Crab / Without Crab)" },
      { name: "Crispy Pork Belly & Pomelo Salad", price: "650", description: "Pomegranate, Mint & Thai Basil Dressing" },
      { name: "Spicy Rare Beef Salad", price: "700", description: "Toasted Rice, Mint, Arugula, Cherry Tomato" },
      { name: "Smoked Chicken Salad", price: "650", description: "Smoked Chicken Thigh, Rocket, Kohlrabi, Toasted Coconut, Cashewnut, Spicy Green Curry Dressing" },
      { name: "Mustard Leaf Salad", price: "550", description: "Mustard Leaf, Toasted Coconut, Cashewnut, Crispy Garlic Sesame" }
    ]
  },
  {
    category: "Mains",
    items: [
      { name: "Mild Vegetarian Coconut Curry", price: "750", description: "Tofu, Pumpkin, Water Chestnut, Lychee, Straw Mushrooms" },
      { name: "Smoked Sweet Potato Cashew Curry", price: "750", description: "Sweet Potato, Water Chestnut, Bamboo Shoot, Cashewnut" },
      { name: "Soba Noodles with Grilled Veggies", price: "750", description: "Bok Choy, Zucchini, Baby Pumpkin, Cashewnut, Tamarind Soy Dressing" },
      { name: "Bastenga Pho", price: "750", description: "Rice Noodle, Fermented Bamboo Shoot, King Oyster Mushroom, Mustard Greens, Shan Tofu Fries, Chili Shoyu Koji, Kimchi" },
      { name: "Exotic Mushroom Chili", price: "850", description: "Milky, White Fungus & King Oyster Mushrooms" },
      { name: "Black Pomfret with Brown Koji", price: "800", description: "Grilled Pomfret, Shoyu Koji, Spicy Amazake Miso" },
      { name: "Banana Leaf Wrapped Fish", price: "850", description: "Catch of the Day, Garden Herbs, Chili Lime Sauce" },
      { name: "Bomras Spicy Prawn Curry", price: "900", description: "Galangal, Ridge Gourd, Burmese Coriander" },
      { name: "Bomras Chili Chicken", price: "750", description: "Snow Mushroom, Kokum, Black Basil" },
      { name: "Bastenga Pork", price: "800", description: "Pork cooked in Fermented Bamboo Shoot" },
      { name: "Tamarind Pork", price: "850", description: "Pork Belly, Miso, Mango Ginger" },
      { name: "Smoked Pork Fried Rice", price: "700", description: "House-Smoked Pork, Sunny Side Egg, Chili Oil" },
      { name: "Slow-cooked Pork Shank", price: "950", description: "Wilted Spinach, Kaffir Lime & Lemongrass Broth" },
      { name: "Beef Chilli", price: "800", description: "Hungarian Black Chilli, Mango Ginger" },
      { name: "Barbeque Beef Tenderloin", price: "900", description: "Grilled Garden Vegetables, Jungle sauce" }
    ]
  },
  {
    category: "Sides & Rice",
    items: [
      { name: "Wok Tossed Garden Greens", price: "500", description: "Add Smoked Pork for INR 200" },
      { name: "Black Sticky Rice", price: "400", description: "" },
      { name: "Coconut Rice", price: "350", description: "" },
      { name: "Steamed Rice", price: "250", description: "" },
      { name: "Egg Fried Rice", price: "400", description: "" },
      { name: "Gucchi Mushroom Fried Rice", price: "700", description: "With / Without Egg & Water Chestnut" }
    ]
  },
  {
    category: "Limited Edition",
    items: [
      { name: "Aldona Pork", price: "1200", description: "Suckling Pig, Wasabi Pumpkin Mash, Garlic, Wilted Spinach" },
      { name: "Steamed Chili Crab", price: "3500", description: "De-Shelled Goan Mud Crab, Homemade Red Curry Paste, Lemongrass, Lemon Basil" },
      { name: "Bomras Mussel Curry", price: "1500", description: "Homemade Curry Paste, Coconut Milk, Garden Herbs" },
      { name: "Goan Tisreo/Clams with Smoked Pork", price: "1200", description: "Mirin, Chili, Garlic" }
    ]
  },
  {
    category: "Desserts",
    items: [
      { name: "Chocolate Fondant", price: "450", description: "Homemade Vanilla Ice Cream" },
      { name: "Tender Coconut Panna Cotta", price: "450", description: "Passion Fruit Coulis" },
      { name: "Crème Brûlée", price: "450", description: "Lemongrass & Ginger" },
      { name: "Pandan Infused Sticky Rice Cake", price: "450", description: "Homemade Tender Coconut Ice Cream" },
      { name: "White Chocolate & Carrot Blondie", price: "450", description: "Dark Chocolate Sorbet" }
    ]
  },
  {
    category: "Sunday Khao Suey Special",
    items: [
      { name: "Veg / Chicken Khao Suey", price: "950", description: "" },
      { name: "Prawn Khao Suey", price: "1300", description: "" }
    ]
  }
];

const drinksMenu = [
  {
    category: "House Special Cocktails",
    description: "All Egg-White Cocktails can be made Vegan",
    items: [
      { name: "Kaffir Lime Martini", price: "650", description: "Vodka, Kaffir Lime Leaf, Lime" },
      { name: "Jamun Feni Picante", price: "650", description: "Jamun Feni, Chili, Asian herbs, Lime" },
      { name: "Bastenga Bloody Mary", price: "650", description: "Vodka, Fermented Bamboo Shoot, Tomato Juice, Tabasco, Worcestershire" },
      { name: "The Pinto Pereira", price: "650", description: "Jamun Feni, Lime" },
      { name: "Coco Chili Highball", price: "650", description: "White Rum, Asian Herbs & Chili Infusion, Coconut Water" },
      { name: "House G & T", price: "650", description: "Gin, Homemade Tonic Water, Garden Thai Basil" },
      { name: "Goan Sunrise", price: "650", description: "Pisco, Passionfruit, Bitters, Egg-White" },
      { name: "\"Danger, Danger\" Clarified Negroni", price: "650", description: "Passionfruit, Gin, Martini Rosso, Campari" },
      { name: "The Bitter End", price: "650", description: "Silver Tequila, Campari, Fresh Grapefruit Juice, House Lavender Syrup, Egg-White" },
      { name: "Bomras Special", price: "650", description: "Vodka, Lemongrass, Ginger" }
    ]
  },
  {
    category: "Classic Cocktails",
    description: "Ask your server for any Classic Cocktail of your choice & we will try our best to make it for you!",
    items: [
      { name: "Whiskey Sour", price: "600", description: "" },
      { name: "Margarita", price: "600", description: "" },
      { name: "Old Fashioned", price: "600", description: "" },
      { name: "Sangria", price: "600", description: "" },
      { name: "Negroni", price: "600", description: "" },
      { name: "Martini", price: "600", description: "" },
      { name: "Daiquiri", price: "600", description: "" }
    ]
  },
  {
    category: "Wine",
    items: [
      { name: "Bubbly", price: "800", description: "Chandon Brut, India | Moët & Chandon, France" },
      { name: "Wine By Glass", price: "750", description: "Sula, Riesling, India | Sensi, Pinot Grigio, Italy | Sula Dindori, Shiraz, India | Santana Tempranillo, Italy" },
      { name: "White Wine", price: "3500", description: "Grover Art Collection, Sauvignon Blanc, India | Le Grand Noir, Chardonnay, France" },
      { name: "Red Wine", price: "3500", description: "Grover la Reserve, Cabernet Sauvignon, India | Le Grand Noir, Shiraz / Ganache, France | Ricossa Barolo, Nebbiolo, Italy | Château Goumin Bordeaux, France | Scirocco Fassati Chianti | Trapiche Malbec, Argentina" }
    ]
  },
  {
    category: "Spirits",
    items: [
      { name: "Vodka", price: "400", description: "Smirnoff | Absolut | Grey Goose | Beluga | Belvedere | Legend of Kremlin | SKY" },
      { name: "Gin", price: "450", description: "Stranger & Sons | Pumori | Hendricks | Botanist | Tanqueray / Tanqueray 10 | Bombay Sapphire | Monkey 47 | Hapusa | Bulldog | Roku | Beefeater | Tamras" },
      { name: "Tequila / Mezcal", price: "550", description: "Jose Cuervo Silver | Jose Cuervo Reposado | Patrón Silver | Patrón Reposado | Creyente" },
      { name: "Blended Whiskey", price: "500", description: "Monkey Shoulder | Woodburns | Chivas 12 YO | J W Black Label | Hibiki | Johnnie Walker Blue Label | Royal Salute 21 YO | Johnnie Walker Gold Label" },
      { name: "Single Malt Whiskey", price: "700", description: "Balvenie 12 YO | Laphroaig 10 YO | Fettercairn | Glenfiddich 12 YO | Glenfiddich 18 YO | Talisker 10 YO | Yamazaki | Clynelish 14 YO | Craigellachie 13 YO | Glenlivet 12 YO | Lagavulin 16 YO" },
      { name: "Rum & Cognac", price: "450", description: "Segredo Aldeia White | Segredo Aldeia Cafe | Bacardi Oro | Hennessy VS | Diplomatico Reserva | Remy Martin | Hennessy XO | Plantation Rum Silver / Dark" },
      { name: "Others", price: "450", description: "Pisco | Campari | Aperol | Jagermeister | Baileys | Cazulo Cashew Feni | Cazulo Dukshiri Feni | House Jamun Feni | Quaffine | Hakushika Sake (300 ml) | Disaronno" }
    ]
  },
  {
    category: "Beers",
    items: [
      { name: "Simba WIT", price: "300", description: "" },
      { name: "GBC Peoples Lager", price: "300", description: "" },
      { name: "Chimay Brown Ale", price: "600", description: "" },
      { name: "Susegado English Ale", price: "350", description: "" },
      { name: "Heineken", price: "300", description: "" },
      { name: "Kingfisher", price: "250", description: "" }
    ]
  },
  {
    category: "Non-Alcoholic Beverages",
    items: [
      { name: "Booch Gold Kombucha", price: "250", description: "" },
      { name: "Kokum No Rum", price: "250", description: "Kokum, Cranberry & Black Salt" },
      { name: "Bomras Refresher", price: "250", description: "Lemongrass & Ginger" },
      { name: "Virgin Passion Mojito", price: "250", description: "Passion fruit Shrubs & Mint" },
      { name: "Perrier Sparkling", price: "300", description: "" },
      { name: "Svami Tonic | Svami Cucumber", price: "200", description: "" },
      { name: "Svami Ginger Ale", price: "200", description: "" },
      { name: "Sepoy & Co. Indian Tonic", price: "200", description: "" },
      { name: "Red Bull", price: "250", description: "" },
      { name: "Kelzai Still", price: "150", description: "" }
    ]
  }
];

export default function DetailedMenu() {
  const [activeTab, setActiveTab] = useState<'food' | 'drinks'>('food');
  
  const currentMenu = activeTab === 'food' ? foodMenu : drinksMenu;

  return (
    <section id="detailed-menu" className="py-24 md:py-32 bg-cream">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-gold-dark font-medium tracking-[0.2em] uppercase text-sm mb-4 block">A La Carte</span>
          <h2 className="text-4xl md:text-5xl font-serif text-deep-green leading-tight mb-10">
            Our <span className="italic text-gold-dark">Offerings</span>
          </h2>
          
          <div className="flex justify-center space-x-4">
            <button 
              onClick={() => setActiveTab('food')}
              className={`px-8 py-3 font-medium uppercase tracking-widest text-sm transition-colors border ${
                activeTab === 'food' 
                  ? 'bg-deep-green text-cream border-deep-green' 
                  : 'bg-transparent text-deep-green border-deep-green/30 hover:border-deep-green'
              }`}
            >
              Food
            </button>
            <button 
              onClick={() => setActiveTab('drinks')}
              className={`px-8 py-3 font-medium uppercase tracking-widest text-sm transition-colors border ${
                activeTab === 'drinks' 
                  ? 'bg-deep-green text-cream border-deep-green' 
                  : 'bg-transparent text-deep-green border-deep-green/30 hover:border-deep-green'
              }`}
            >
              Drinks & Beverages
            </button>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-20 gap-y-16">
          {/* Left Column */}
          <div className="space-y-16">
            {currentMenu.filter((section) => ["Starters", "Mains", "Sunday Khao Suey Special", "House Special Cocktails", "Wine", "Beers"].includes(section.category)).map((section, idx) => (
              <motion.div
                key={section.category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.2 }}
              >
                <h3 className="text-2xl font-serif text-gold-dark uppercase tracking-widest mb-2 border-b border-charcoal/10 pb-4">
                  {section.category}
                </h3>
                {section.description && (
                  <p className="text-sm text-charcoal/60 font-light italic mb-6">
                    {section.description}
                  </p>
                )}
                <div className={`space-y-8 ${!section.description ? 'mt-10' : ''}`}>
                  {section.items.map((item, itemIdx) => (
                    <div key={itemIdx} className="group">
                      <div className="flex items-baseline justify-between">
                        <h4 className="font-serif text-lg text-deep-green group-hover:text-gold-dark transition-colors pr-4">
                          {item.name}
                        </h4>
                        {item.price && (
                          <>
                            <div className="flex-grow border-b border-dotted border-charcoal/20 mx-2 relative top-[-6px]"></div>
                            <span className="font-sans text-charcoal font-medium pl-4">{item.price}</span>
                          </>
                        )}
                      </div>
                      {item.description && (
                        <p className="text-sm text-charcoal/60 font-light mt-1.5 leading-relaxed max-w-[90%]">
                          {item.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right Column */}
          <div className="space-y-16">
            {currentMenu.filter((section) => !["Starters", "Mains", "Sunday Khao Suey Special", "House Special Cocktails", "Wine", "Beers"].includes(section.category)).map((section, idx) => (
              <motion.div
                key={section.category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 + (idx * 0.2) }}
              >
                <h3 className="text-2xl font-serif text-gold-dark uppercase tracking-widest mb-2 border-b border-charcoal/10 pb-4">
                  {section.category}
                </h3>
                {section.description && (
                  <p className="text-sm text-charcoal/60 font-light italic mb-6">
                    {section.description}
                  </p>
                )}
                <div className={`space-y-8 ${!section.description ? 'mt-10' : ''}`}>
                  {section.items.map((item, itemIdx) => (
                    <div key={itemIdx} className="group">
                      <div className="flex items-baseline justify-between">
                        <h4 className="font-serif text-lg text-deep-green group-hover:text-gold-dark transition-colors pr-4">
                          {item.name}
                        </h4>
                        {item.price && (
                          <>
                            <div className="flex-grow border-b border-dotted border-charcoal/20 mx-2 relative top-[-6px]"></div>
                            <span className="font-sans text-charcoal font-medium pl-4">{item.price}</span>
                          </>
                        )}
                      </div>
                      {item.description && (
                        <p className="text-sm text-charcoal/60 font-light mt-1.5 leading-relaxed max-w-[90%]">
                          {item.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
