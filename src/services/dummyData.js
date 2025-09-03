// Dummy data for the Krishi App

export const crops = [
  {
    id: 1,
    name: "Wheat",
    season: "Rabi",
    sowingDate: "2023-11-10",
    harvestDate: "2024-03-20",
    area: 3.5,
    status: "Growing",
    farmerId: 1,
    location: "Punjab"
  },
  {
    id: 2,
    name: "Rice",
    season: "Kharif",
    sowingDate: "2023-06-15",
    harvestDate: "2023-10-01",
    area: 2.0,
    status: "Harvested",
    farmerId: 2,
    location: "West Bengal"
  },
  {
    id: 3,
    name: "Maize",
    season: "Kharif",
    sowingDate: "2023-07-01",
    harvestDate: "2023-11-15",
    area: 1.5,
    status: "Growing",
    farmerId: 1,
    location: "Punjab"
  },
  {
    id: 4,
    name: "Sugarcane",
    season: "Year-round",
    sowingDate: "2023-02-15",
    harvestDate: "2024-02-15",
    area: 4.0,
    status: "Growing",
    farmerId: 3,
    location: "Maharashtra"
  },
  {
    id: 5,
    name: "Cotton",
    season: "Kharif",
    sowingDate: "2023-05-20",
    harvestDate: "2023-12-10",
    area: 2.5,
    status: "Harvested",
    farmerId: 4,
    location: "Gujarat"
  }
];

export const farmers = [
  {
    id: 1,
    name: "Rajesh Kumar",
    mobile: "+91 98765 43210",
    landSize: 5.5,
    address: "Village: Ramgarh, District: Ludhiana, Punjab - 141001",
    crops: ["Wheat", "Maize"],
    joinDate: "2020-01-15"
  },
  {
    id: 2,
    name: "Priya Sharma",
    mobile: "+91 87654 32109",
    landSize: 3.0,
    address: "Village: Bardhaman, District: Bardhaman, West Bengal - 713101",
    crops: ["Rice"],
    joinDate: "2021-03-20"
  },
  {
    id: 3,
    name: "Amit Patel",
    mobile: "+91 76543 21098",
    landSize: 6.0,
    address: "Village: Kolhapur, District: Kolhapur, Maharashtra - 416001",
    crops: ["Sugarcane"],
    joinDate: "2019-11-10"
  },
  {
    id: 4,
    name: "Sunita Devi",
    mobile: "+91 65432 10987",
    landSize: 4.5,
    address: "Village: Surat, District: Surat, Gujarat - 395001",
    crops: ["Cotton"],
    joinDate: "2022-06-05"
  }
];

export const marketPrices = [
  {
    id: 1,
    cropName: "Wheat",
    region: "Punjab",
    price: 2200,
    unit: "₹/quintal",
    date: "2024-01-15",
    market: "Ludhiana Mandi"
  },
  {
    id: 2,
    cropName: "Rice",
    region: "West Bengal",
    price: 1800,
    unit: "₹/quintal",
    date: "2024-01-15",
    market: "Bardhaman Mandi"
  },
  {
    id: 3,
    cropName: "Maize",
    region: "Punjab",
    price: 1900,
    unit: "₹/quintal",
    date: "2024-01-15",
    market: "Ludhiana Mandi"
  },
  {
    id: 4,
    cropName: "Sugarcane",
    region: "Maharashtra",
    price: 320,
    unit: "₹/quintal",
    date: "2024-01-15",
    market: "Kolhapur Mandi"
  },
  {
    id: 5,
    cropName: "Cotton",
    region: "Gujarat",
    price: 6500,
    unit: "₹/quintal",
    date: "2024-01-15",
    market: "Surat Mandi"
  }
];

export const inventory = [
  {
    id: 1,
    name: "Urea Fertilizer",
    category: "Fertilizer",
    quantity: 50,
    unit: "bags",
    lastUpdated: "2024-01-10",
    minThreshold: 10,
    status: "In Stock"
  },
  {
    id: 2,
    name: "Wheat Seeds",
    category: "Seeds",
    quantity: 25,
    unit: "kg",
    lastUpdated: "2024-01-12",
    minThreshold: 5,
    status: "In Stock"
  },
  {
    id: 3,
    name: "Tractor",
    category: "Equipment",
    quantity: 2,
    unit: "units",
    lastUpdated: "2024-01-08",
    minThreshold: 1,
    status: "In Stock"
  },
  {
    id: 4,
    name: "Pesticide",
    category: "Chemical",
    quantity: 8,
    unit: "liters",
    lastUpdated: "2024-01-14",
    minThreshold: 10,
    status: "Low Stock"
  },
  {
    id: 5,
    name: "Rice Seeds",
    category: "Seeds",
    quantity: 3,
    unit: "kg",
    lastUpdated: "2024-01-13",
    minThreshold: 5,
    status: "Low Stock"
  }
];

export const weatherData = {
  current: {
    temperature: 28,
    humidity: 65,
    windSpeed: 12,
    condition: "Partly Cloudy",
    location: "Ludhiana, Punjab"
  },
  forecast: [
    {
      date: "2024-01-16",
      high: 30,
      low: 18,
      condition: "Sunny",
      precipitation: 0
    },
    {
      date: "2024-01-17",
      high: 32,
      low: 20,
      condition: "Partly Cloudy",
      precipitation: 10
    },
    {
      date: "2024-01-18",
      high: 29,
      low: 17,
      condition: "Rainy",
      precipitation: 80
    }
  ]
};
