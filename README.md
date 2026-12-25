<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/social/netevd-banner-dark.png">
  <img src="docs/social/netevd-banner-light.png" width="840" alt="netevd: kernel events, your scripts. Linux network events into drop-in hooks.">
</picture>

[![CI](https://github.com/zyvorai/zyvor-netevd/actions/workflows/ci.yml/badge.svg)](https://github.com/zyvorai/zyvor-netevd/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/zyvorai/zyvor-netevd?label=release&color=0071e3)](https://github.com/zyvorai/zyvor-netevd/releases)
[![License: Zyvor Production Licence v2.0](https://img.shields.io/badge/license-Zyvor_Production_Licence_v2.0-0071e3)](LICENSE)

[Quickstart](#quickstart) &nbsp;·&nbsp; [User guide](docs/user/README.md) &nbsp;·&nbsp; [eBPF](docs/user/ebpf.md) &nbsp;·&nbsp; [Config example](config/netevd.example.yaml)

</div>

![Kernel in; hooks, routes and metrics out: NetworkState, hook directories, policy routing, REST and Prometheus](docs/ux/readme-how-it-works.jpg)

A small Linux daemon that turns network events into drop-in hook scripts. netevd listens to netlink (and opt-in eBPF) across systemd-networkd, NetworkManager and dhclient, runs your `/etc/netevd/<event>.d/` scripts, fixes multi-homed return paths with automatic policy routing, and exposes a REST API and Prometheus metrics.

## Quickstart

Linux with systemd-networkd, NetworkManager or dhclient. Release tarball (amd64; arm64 is on the [releases page](https://github.com/zyvorai/zyvor-netevd/releases)):

```bash
curl -LO https://github.com/zyvorai/zyvor-netevd/releases/download/v0.4.1/netevd-0.4.1-linux-amd64.tar.gz
tar xzf netevd-*-linux-amd64.tar.gz && cd netevd-*-linux-amd64
sudo ./install.sh && sudo systemctl enable --now netevd
```

Add a hook:

```bash
sudo tee /etc/netevd/routable.d/01-notify.sh >/dev/null <<'HOOK'
#!/bin/bash
logger -t netevd "$LINK is routable: $ADDRESSES"
HOOK
sudo chmod +x /etc/netevd/routable.d/01-notify.sh
```

When the interface becomes fully routable, that script runs. `netevd explain routable -l eth0` shows what would run without executing anything. Building from source or a container: [guide](docs/guide.md#install).

## What you get

| Feature | What it does |
|---|---|
| **Hook directories** | Carrier, routable, link, address and more, with `$LINK`, `$STATE`, `$ADDRESSES` and `$JSON`. [Contract](docs/hooks-contract.md) |
| **Three backends** | One contract for systemd-networkd, NetworkManager and dhclient, over netlink with no polling. |
| **Policy routing** | Per-interface tables and rules for the interfaces you list, removed when addresses leave. [Guide](docs/guide.md#policy-routing) |
| **Observe-only eBPF** | Opt-in packet drops, TCP retransmits and resets as hooks. No deny, DNS/SNI or process attribution. |
| **REST and metrics** | Status, events, a live stream, health and Prometheus on `:9090`; loopback by default, optional token and TLS. |
| **Operator tools** | `netevd check-config`, `explain` and `trigger`. [Hardening](docs/hardening.md) |

## Maturity

| Area | Status |
|---|---|
| Netlink watchers, the three backends, hook directories | Default build |
| Automatic policy routing | Default build, per interface listed in `routing.policy_rules` |
| REST API and Prometheus metrics | Default build, `:9090` |
| eBPF drops, TCP retransmit, TCP reset | Opt-in (`--features ebpf`), observe-only |

What comes next: [docs/ROADMAP.md](docs/ROADMAP.md).

## Documentation

| Topic | Pages |
|---|---|
| Start | [Guide](docs/guide.md) · [User guide](docs/user/README.md) · [FAQ](docs/FAQ.md) |
| Reference | [Hooks contract](docs/hooks-contract.md) · [eBPF](docs/user/ebpf.md) · [Hardening](docs/hardening.md) |
| Project | [Changelog](CHANGELOG.md) · [Roadmap](docs/ROADMAP.md) · [Security](SECURITY.md) |

## Support

[sales@zyvor.dev](mailto:sales@zyvor.dev) · [Issues](https://github.com/zyvorai/zyvor-netevd/issues) · [SECURITY.md](SECURITY.md)

## Donate

It is free to evaluate for 60 days (no production use), and free for your own internal operations on up to 3 nodes, production included, under the [Free Use Addendum](FREE-USE-ADDENDUM.md). Other use needs a commercial license (sales@zyvor.dev). If it helps you, you can donate any amount you like: <https://zyvor.dev/donate>. A donation is voluntary and supports development and maintenance. It is not a purchase: it buys no support, SLA, features, priority or license, and it is not tax-deductible (Zyvor AI Labs Private Limited is a company, not a charity). Support contracts are separate: [sales@zyvor.dev](mailto:sales@zyvor.dev).

## License

**Free, with no order** ([netevd Free Use Addendum](FREE-USE-ADDENDUM.md)): evaluate on any number of nodes for 60 days (no production use), or run up to 3 nodes, production included. This applies where other text here says a paid order is needed.

netevd is source-available under the **[Zyvor Production Licence v2.0](LICENSE)** (SPDX `LicenseRef-Zyvor-Production-2.0`, also in [LICENSES/](LICENSES/LicenseRef-Zyvor-Production-2.0.txt); see [NOTICE](NOTICE)). A 30-day trial is available on request from [sales@zyvor.dev](mailto:sales@zyvor.dev) (a paid evaluation Order at no charge); production and any other use needs a paid Order under the Zyvor Production Licence v2.0 ([zyvor.dev/buy](https://zyvor.dev/buy)).

**Price:** INR 999 per host per year incl. 18% GST in India; US$10 per host per year excl. tax elsewhere. Buy: [zyvor.dev/buy](https://zyvor.dev/buy). Orders of USD 5,000 or more and quotes are invoiced in USD through Skydo.

**Zyvor Enterprise** adds what production teams ask for: supported releases, deployment and upgrade guidance, priority incident triage, a named technical contact and 24x7 critical intake. Plans and terms: [docs/SUBSCRIPTION-MODEL.md](docs/SUBSCRIPTION-MODEL.md) · [Pricing](https://zyvor.dev/pricing?utm_source=github&utm_medium=netevd&utm_campaign=readme_license) · [sales@zyvor.dev](mailto:sales@zyvor.dev).

Report vulnerabilities per [SECURITY.md](SECURITY.md).
