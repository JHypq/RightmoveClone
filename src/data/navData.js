// src/data/navData.js
export const NAV_ITEMS = [
  {
    key: "buy",
    label: "Buy",
    columns: [
      { items: [
        { label: "Property for sale", to: "#" },
        { label: "New homes for sale", to: "#" },
      ]},
      { items: [
        { label: "Property valuation", to: "#" },
        { label: "Investors", to: "#" },
        { label: "Mortgages", to: "#" },
      ]},
    ],
  },
  {
    key: "rent",
    label: "Rent",
    columns: [
      { items: [
        { label: "Property to rent", to: "#" },
        { label: "Student property to rent", to: "#" },
      ]},
    ],
  },
  {
    key: "prices",
    label: "House Prices",
    columns: [
      { items: [
        { label: "Sold house prices", to: "#" },
        { label: "Property valuation", to: "#" },
      ]},
      { items: [
        { label: "Instant online valuation", to: "#" },
      ]},
    ],
  },
  {
    key: "agents",
    label: "Find Agent",
    columns: [
      { items: [
        { label: "Find estate agents", to: "#" },
      ]},
    ],
  },
  {
    key: "commercial",
    label: "Commercial",
    columns: [
      { items: [
        { label: "Commercial property to rent", to: "#" },
        { label: "Commercial property for sale", to: "#" },
        { label: "Advertise commercial property", to: "#" },
      ]},
    ],
  },
  {
    key: "inspire",
    label: "Inspire",
    alignRight: true,
    columns: [
      { items: [
        { label: "Moving stories", to: "#" },
        { label: "Property news", to: "#" },
        { label: "Energy efficiency", to: "#" },
      ]},
      { items: [
        { label: "Property guides", to: "#" },
        { label: "Housing trends", to: "#" },
        { label: "Mortgage guides", to: "#" },
      ]},
      { items: [
        { label: "Overseas blog", to: "#" },
        { label: "Country guides", to: "#" },
      ]},
    ],
  },
  {
    key: "overseas",
    label: "Overseas",
    alignRight: true,
    columns: [
      { items: [
        { label: "All countries", to: "#" },
        { label: "Spain", to: "#" },
        { label: "France", to: "#" },
      ]},
      { items: [
        { label: "Portugal", to: "#" },
        { label: "Italy", to: "#" },
        { label: "Greece", to: "#" },
      ]},
      { items: [
        { label: "Currency", to: "#" },
        { label: "Sell overseas property", to: "#" },
      ]},
    ],
  },
]
