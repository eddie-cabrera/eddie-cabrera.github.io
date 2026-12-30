// The Hardware, Software and What's next lists on the Home lab page come from this file.
// The diagram and the description are in homelab.html.
// This page is public: keep IP addresses, port and remote access details, and other people's servers out of it.
window.HOMELAB = {
  // Optional: add steps like { title: "How it started", text: "..." } and a "How it grew" section appears.
  story: [],
  hardware: [
    { name: "Rack", detail: "Tecmojo 12U, 10-inch, white", text: "Holds the gateway, the switch and the server in one closet." },
    { name: "Server", detail: "HP Z2 Mini G5", text: "Intel Core i5-10500 with 32 GB of DDR4-3200 memory and two 128 GB SSDs." },
    { name: "Switch", detail: "Ubiquiti Flex Mini 2.5G", text: "Five 2.5-gigabit ports, with one still open." },
    { name: "Gateway", detail: "Xfinity gateway", text: "The router, and the first of two Wi-Fi access points." },
    { name: "Access point", detail: "TP-Link AX3000", text: "The second access point: a Wi-Fi 6 range extender wired in at the office, with roaming set up between it and the gateway." }
  ],
  software: [
    { name: "Proxmox", detail: "Virtualization", text: "Runs on the server itself and hosts two Linux containers." },
    { name: "Pi-hole", detail: "Network-wide ad blocking", text: "Has its own container and covers my phone, Mac and Shield TV." },
    { name: "Docker", detail: "Containers", text: "Runs the Minecraft server inside the second Linux container." },
    { name: "Minecraft server", detail: "Games", text: "For playing with friends. It has an SSD to itself." }
  ],
  next: [
    { title: "Battery backup", text: "Planned" },
    { title: "Regular backups", text: "Planned" },
    { title: "NAS", text: "Planned" },
    { title: "Bigger SSD", text: "Under consideration" },
    { title: "My own router", text: "Under consideration" }
  ]
};
