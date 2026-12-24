# Computer Networks Packet Tracer Practice

**Live demo:** [https://fahadjavaid114.github.io/Computer-Networks-Packet-Tracer-Practice/](https://fahadjavaid114.github.io/Computer-Networks-Packet-Tracer-Practice/)

A Computer Networks course lab exercise built with Cisco Packet Tracer to explore Ethernet switching and redundant Layer 2 topology design.

## What is included

The original simulation file, `topologies/full-mesh-switching.pkt`, contains:

- Four Cisco 2960-24TT switches connected in a full mesh (six inter-switch links).
- Four PC endpoints, one per switch (four access links).
- One power distribution device in the physical workspace.
- Ten copper links in total: straight-through connections from PCs to switches and crossover links between switches.

The layout demonstrates redundant physical paths between switches and provides a starting point for studying Ethernet connectivity and Spanning Tree Protocol behavior.

| Connection | Interfaces |
| --- | --- |
| PC0 to Switch0 | PC FastEthernet0, switch FastEthernet0/1 |
| PC1 to Switch1 | PC FastEthernet0, switch FastEthernet0/1 |
| PC2 to Switch2 | PC FastEthernet0, switch FastEthernet0/1 |
| PC3 to Switch3 | PC FastEthernet0, switch FastEthernet0/1 |
| Switch0 to Switch2; Switch1 to Switch3 | FastEthernet0/2 on both ends |
| Switch0 to Switch1; Switch2 to Switch3 | FastEthernet0/3 on both ends |
| Switch0 to Switch3; Switch1 to Switch2 | FastEthernet0/4 on both ends |

## Local run setup

Clone the repository (or download its ZIP and open the extracted folder):

```sh
git clone https://github.com/fahadjavaid114/Computer-Networks-Packet-Tracer-Practice.git
cd Computer-Networks-Packet-Tracer-Practice
```

1. Install Cisco Packet Tracer 8.2.2 from Cisco's [official learning site](https://www.netacad.com/).
2. Download this repository or its `.pkt` file.
3. Open `topologies/full-mesh-switching.pkt` in Packet Tracer.
4. Explore the switch connections in Logical Workspace or inspect the physical workspace.

The saved topology does not contain assigned IPv4 addresses on the PCs. It is a Layer 2 topology exercise, not a preconfigured end-to-end IP connectivity demo. To investigate connectivity, assign appropriate test IP addresses and use Packet Tracer's simulation tools on your own copy.

## Verification

The artifact is the original saved Packet Tracer file, renamed for clarity. A read-only structural inspection confirmed Packet Tracer format version 8.2.2.0400, nine simulated devices and ten copper links. The simulator itself was not executed during repository preparation; no ping results, convergence measurements or runtime tests are claimed.

- Original file size: 44,243 bytes
- SHA-256: `019fabb4df04d97d1e3972ff303702f9d4645b059529a7bc29454b5d2ec04588`

## Author

Fahad Javaid

Cisco Packet Tracer is a separate Cisco application and is not distributed with this repository.

## Interactive browser topology

[Explore the topology](https://fahadjavaid114.github.io/Computer-Networks-Packet-Tracer-Practice/) in a static browser viewer. Select a device or cable to see its exact documented interfaces, then explore graph-theoretic path redundancy with or without a single omitted physical link. This is not packet simulation, STP, or IP forwarding; the original Packet Tracer file is unchanged.

The browser visualization is dependency-free. Serve the `web/` directory with a local static server (for example `python -m http.server --directory web 8000`). Run `node --test tests/topology.test.mjs` to verify the original file checksum, device/link map, all distinct PC-pair path counts and single-link-removal behavior.
