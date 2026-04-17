'use client'

import { ThemeProvider } from '@/app/theme-context'
import { NotesDisplay } from '@/components/notes-display'
import { ThemeSwitcher } from '@/components/theme-switcher'

const CCNA_NOTES = `CCNA Notes
  
Understanding Network Switches and Layer 2 Switching________________________________________
Introduction: What is a Network Switch and Why is it Important?
•	A network switch is a central device that connects many devices (PCs, servers, printers, IP phones, cameras, IoT devices) within a Local Area Network (LAN).
•	It enables devices to communicate efficiently — forwarding data only to the device intended, making networks scalable and manageable.
•	Switches work mainly at Layer 2 (Data Link Layer) of the OSI model, using MAC addresses (hardware identifiers) inside Ethernet frames to forward data.
•	Unlike direct PC-to-PC cable connections (which are limited), switches enable hundreds of devices to communicate on the same network.
________________________________________
Section 1: Why Do We Need Switches?
•	Direct PC-to-PC connection requires one cable per pair; not scalable beyond two devices.
•	Devices usually have one LAN port; to connect many devices, a central device is necessary — this device is the network switch.
•	Switches replaced hubs, which just copied signals to all ports causing congestion and inefficiency.
•	Switches:
o	Are manageable (can be configured and monitored).
o	Have memory to track connected devices.
o	Make network communication efficient and scalable.



Section 2: Devices Connected to Switches
•	Switch ports connect:
o	PCs and Workstations
o	Servers (high-performance computers running Linux, Windows, etc.)
o	Printers
o	IP Phones
o	IP Cameras
o	IoT devices (smart sensors, smart home gadgets)
•	Switches vary by port count (12, 24, 48 ports etc.).
•	Multiple switches can be linked (cascaded) for bigger networks.

Section 3: How Do Devices Communicate Through Switches?
•	Every device needs an IP address to communicate: manually assigned or via DHCP (a server that gives IPs automatically).
•	Switches come pre-configured for basic communication; no special setup needed initially.
•	Switches run a small operating system (Cisco IOS) and maintain a MAC address table to forward data properly.
•	Switch ports are active by default, unlike routers which need manual start-up of ports.

Section 4: Accessing and Configuring Switches
•	Connect to switches using a console cable and terminal programs like PuTTY or SecureCRT.
•	Basic settings:
o	Set passwords for security (console, remote access).
o	Assign a hostname for identification.
o	Display login banners to show messages on access.
•	Passwords can be encrypted to avoid exposure (service password-encryption).

Section 5: Switch Hardware and Software Details
•	Important info for troubleshooting includes:
o	Motherboard serial numbers
o	Power supply specs
o	IOS software version (e.g., Cisco IOS 15.x)
o	Configuration registers (control how switch boots)
•	Warranty and support often require these hardware details.

Section 6: Port Status and Monitoring
•	Ports can be:
o	Connected (device plugged in and active)
o	Not Connected (no device attached)
o	Disabled (manually turned off)
•	Use commands like show interface status to check port state.
•	Give ports descriptive names (e.g., "connected to PC1") for easy management.




Section 7: Layer 2 vs Layer 3 Switches in Networks
Feature	Layer 2 Switch	Layer 3 Switch
Works at OSI layer	Data Link Layer (Layer 2)	Network Layer (Layer 3)
Forwards based on	MAC addresses	IP addresses (routing between networks/VLANs)
Role in network	Access layer (connecting end devices)	Distribution layer (routing inside LAN)
Can perform routing?	No	Yes

•	Layer 2 switches handle local device communication.
•	Layer 3 switches route between VLANs or subnets.
•	Routers are still needed for Internet/external connections.

Section 8: Troubleshooting and Discovery Protocols
•	Always start troubleshooting with physical checks: cables, connectors.
•	Switches use protocols to identify neighbors:
o	CDP (Cisco Discovery Protocol) – Cisco proprietary
o	LLDP (Link Layer Discovery Protocol) – industry-standard
•	These protocols send periodic hello messages to keep neighbor info updated (every 60 seconds typically).


Section 9: Ethernet Frames and Layer 2 Forwarding
•	Ethernet frame structure important for forwarding:
Field	Description
Preamble (7 bytes)	Signals start of frame; clocks sync
Start Frame Delimiter (1 byte)	Marks actual frame start
Destination MAC	Address switch uses to forward frame
Source MAC	Sender's hardware address
Length/Type	Protocol type (e.g. IPv4, ARP)
Data	Actual information being sent
CRC (Cyclic Redundancy Check)	Error detection code ensuring data intact

•	Switch reads destination MAC to decide which port to forward frame to.

Section 10: What is Switching? Types of Switching
•	Switching means moving data from one switch port to another.
•	Based on OSI layers:
•	Layer 2 Switching: MAC address based (Ethernet switches)
•	Layer 3 Switching: IP address-based routing/switching
•	Layer 4 Switching: Based on TCP/UDP port numbers (rare, advanced cases)
•	Focus here is Layer 2 switching — core of LAN connectivity.

Section 11: Core Functions of Ethernet Switches
Function	Description
Address Learning	Stores source MAC addresses and port mapping dynamically
Forwarding	Sends frames to correct port based on destination MAC lookup
Filtering	Prevents sending frames back to source port or unnecessary ports
Loop Avoidance	Uses Spanning Tree Protocol (STP) to stop network loops causing traffic issues

Section 12: MAC Address Learning & Gracious ARP
•	Gracious ARP: devices broadcast ARP packets to check IP address uniqueness before joining network.
•	Switch learns MAC addresses from ARP broadcast source address and updates MAC table.
•	If duplicate IPs found, alerts are raised to prevent conflicts.

Section 13: MAC Address Table & Aging Time
•	Switch keeps a MAC Address Table → maps MAC addresses to switch ports.
•	Entries are dynamic:
o	Default aging time = 300 seconds — if not seen again, entries are removed.
•	Static MAC entries can be set for important devices to prevent flooding and improve performance.
•	Aging time can be customized to fit the network needs.

Section 14: Flooding on Switches
Flooding Type	Description
Broadcast flooding	Frames sent to all ports (when destination MAC is broadcast address)
Unknown unicast flooding	Frames sent to all ports when destination MAC is unknown in MAC address table
Multicast flooding	Frames sent to multiple relevant ports for multicast groups

•	Flooding uses bandwidth and CPU; minimizing unknown unicast flooding by configuring static MAC entries and tuning aging timers is best practice for large networks.

Conclusion: Key Points to Remember
•	Switches connect multiple devices efficiently inside a LAN using MAC addresses.
•	Work primarily at Layer 2, but some advanced switches can handle Layer 3 routing.
•	Manage switch access securely (passwords, banners).
•	Understand port statuses and monitor connections actively.
•	Learn Ethernet frame structure to grasp data forwarding.
•	Master switch functions: address learning, forwarding, filtering, loop avoidance.
•	Familiarize with MAC address table behavior, aging times, and flooding to optimize performance.
•	Use discovery protocols (CDP, LLDP) for effective network management and troubleshooting.
________________________________________
Quick Summary Table
Topic	Summary
Switch Role	Central device connecting many LAN devices
Operation Layer	Layer 2 (MAC address-based forwarding)
Switch Access	Console cable & terminal software, Cisco IOS OS
Device Types Connected	PCs, servers, printers, IP phones, cameras, IoT devices
Switching Types	Layer 2 (MAC), Layer 3 (IP routing), Layer 4 (TCP/UDP ports)
Ethernet Frame Fields	Preamble, SFD, MAC addresses, CRC
Switch Functions	Learn MACs, forward frames, filter traffic, avoid loops
MAC Address Table	Maps MAC addresses to ports; aging time ~ 300 sec by default
Flooding Types	Broadcast, unknown unicast, multicast
Security and Monitoring	Passwords, port descriptions, status checks, CDP/LLDP`

function PageContent() {
  return (
    <div
      className="flex flex-col h-screen w-full"
      style={{ backgroundColor: 'var(--theme-bg)' }}
    >
      {/* Header */}
      <header
        className="flex items-center justify-between px-8 py-4 border-b sticky top-0 z-20"
        style={{
          backgroundColor: 'var(--theme-card)',
          borderColor: 'var(--theme-border)',
        }}
      >
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold"
            style={{ backgroundColor: 'var(--theme-accent)' }}
          >
            📝
          </div>
          <h1
            className="text-xl font-semibold"
            style={{ color: 'var(--theme-text)' }}
          >
            Notes App
          </h1>
        </div>
        <ThemeSwitcher />
      </header>

      {/* Main content */}
      <NotesDisplay content={CCNA_NOTES} title="CCNA Networking Notes" />
    </div>
  )
}

export default function Page() {
  return (
    <ThemeProvider>
      <PageContent />
    </ThemeProvider>
  )
}
