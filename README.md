<div align="center">

<img src="docs/assets/hero.svg" width="100%" alt="netevd: kernel events, your scripts. Linux network events into drop-in hooks.">

[![CI](https://github.com/zyvorai/zyvor-netevd/actions/workflows/ci.yml/badge.svg)](https://github.com/zyvorai/zyvor-netevd/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/zyvorai/zyvor-netevd?label=release&color=0071e3)](https://github.com/zyvorai/zyvor-netevd/releases)
[![License: Zyvor Production Licence v2.0](https://img.shields.io/badge/license-Zyvor_Production_Licence_v2.0-0071e3)](LICENSE)

[Quickstart](#quickstart) &nbsp;·&nbsp; [User guide](docs/user/README.md) &nbsp;·&nbsp; [eBPF](docs/user/ebpf.md) &nbsp;·&nbsp; [Config example](config/netevd.example.yaml)

</div>

<p align="center"><b>When the network changes, your script runs.</b></p>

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

<table>
<tr>
<td width="33%" valign="top">

**Hook directories**

Carrier, routable, link, address and more, with `$LINK`, `$STATE`, `$ADDRESSES` and `$JSON`. [Contract](docs/hooks-contract.md)

</td>
<td width="33%" valign="top">

**Three backends**

One contract for systemd-networkd, NetworkManager and dhclient, over netlink with no polling.

</td>
<td width="33%" valign="top">

**Policy routing**

Per-interface tables and rules for the interfaces you list, removed when addresses leave. [Guide](docs/guide.md#policy-routing)

</td>
</tr>
<tr>
<td width="33%" valign="top">

**Observe-only eBPF**

Opt-in packet drops, TCP retransmits and resets as hooks. No deny, DNS/SNI or process attribution.

</td>
<td width="33%" valign="top">

**REST and metrics**

Status, events, a live stream, health and Prometheus on `:9090`; loopback by default, optional token and TLS.

</td>
<td width="33%" valign="top">

**Operator tools**

`netevd check-config`, `explain` and `trigger`. [Hardening](docs/hardening.md)

</td>
</tr>
</table>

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

## Licence

**Free** on up to 3 nodes for your own use, production included.\
**Free to evaluate** for 60 days on any number of nodes (not for production).\
**Anything else** needs a paid order: [pricing](https://zyvor.dev/pricing) · sales@zyvor.dev

Source-available under the [Zyvor Production Licence v2.0](LICENSE) with the
[Free Use Addendum](FREE-USE-ADDENDUM.md). Those files are the terms; this is a summary.
Earlier releases keep the licence they shipped with.
