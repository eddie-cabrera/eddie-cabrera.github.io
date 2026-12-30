// Everything on the Gear page comes from this file. Copy a { name: ... } line to add an item.
// icon can be: laptop, phone, tablet, tvbox, console, handheld, headphones, earbuds, monitor, keyboard, mouse
// Each item can also have:
//   text: "What I think of it."   again: "Yes"   photo: "images/my-photo.jpg" (replaces the drawing)
// While sample is true, items without their own text show the filler below. Set it to false when you are done.
window.GEAR = {
  sample: true,
  filler: { text: "Filler: what I like about it, and what I would change.", again: "Filler" },
  groups: [
    { group: "Everyday", items: [
      { icon: "laptop", name: "MacBook Neo", use: "512 GB" },
      { icon: "phone", name: "iPhone 14 Pro Max", use: "My phone since it came out" },
      { icon: "tablet", name: "Lenovo Legion Y700", use: "Tablet for school and emulation gaming" }
    ] },
    { group: "Custom gaming PC", photo: "", text: "", parts: [
      ["Case", "Fractal Design Terra"],
      ["Processor", "AMD Ryzen 5 9600X"],
      ["Motherboard", "ASRock B850I Lightning WiFi"],
      ["Cooler", "Thermalright AXP90-X53 Full Copper"],
      ["Graphics card", "Radeon RX 6700 XT"],
      ["Memory", "Crucial by Micron, 32 GB"],
      ["Storage", "Samsung 990 EVO Plus, 1 TB"],
      ["Power supply", "Corsair SF850 Platinum"]
    ] },
    { group: "Games and TV", items: [
      { icon: "console", name: "Nintendo Switch OLED", use: "Gaming" },
      { icon: "handheld", name: "Nintendo Switch Lite", use: "Gaming" },
      { icon: "tvbox", name: "NVIDIA Shield TV Pro", use: "TV box" }
    ] },
    { group: "Audio", items: [
      { icon: "headphones", name: "Sony WH-1000XM4", use: "Headphones" },
      { icon: "earbuds", name: "CMF Buds 2 Plus", use: "Earbuds" }
    ] },
    { group: "Home lab", text: "My home lab is part of the setup too, and it has its own page.", link: ["homelab.html", "See the home lab"] }
  ]
};
