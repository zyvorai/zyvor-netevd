# netevd guide

Install options, eBPF, hooks, policy routing, configuration, security and the REST API.

[Back to the README](https://github.com/zyvorai/zyvor-netevd/blob/main/README.md)

## Why netevd

| You have… | netevd gives you… |
|-----------|-------------------|
| Scripts that should run when the network changes | Drop a file in `/etc/netevd/routable.d/` |
| Multi-homed return-path breakage | Automatic per-interface tables + policy rules |
| NetworkManager `dispatcher.d` only | One contract for networkd, NM, and dhclient |
| Cron polling `ip addr` | Real netlink multicast (&lt;100 ms) |
| Silent `kfree_skb` / TCP RST netlink never sees | Opt-in eBPF → `drops.d` / `tcp-reset.d` |
| Hand-rolled netlink + debounce + safe exec | Already done — with validated `$LINK` / `$JSON` |

![Capabilities at a glance: Hook, Route, Observe, Operate](ux/readme-capabilities.jpg)

## Install

### From source

```bash
git clone https://github.com/zyvorai/zyvor-netevd.git && cd zyvor-netevd
cargo build --release
# optional: make -C ebpf && cargo build --release --features ebpf
sudo install -Dm755 target/release/netevd /usr/bin/netevd
sudo install -Dm644 systemd/netevd.service /lib/systemd/system/netevd.service
sudo install -Dm644 config/netevd.example.yaml /etc/netevd/netevd.yaml
sudo systemctl enable --now netevd
```

### Container

```bash
git clone https://github.com/zyvorai/zyvor-netevd.git && cd zyvor-netevd
docker build -f Dockerfile.alpine -t netevd .   # or Dockerfile.ubuntu
```

Anonymous pulls of the images from `ghcr.io` are refused at present, so build locally. The Alpine image is the scanned default; the Ubuntu one carries unpatched upstream base-image CVEs. Hook scripts have `bash` and `ip`; D-Bus uses zbus (no `dbus`/`systemd` in the image).

### Remote lab prove

```bash
./scripts/deploy-remote.sh <host> [user]   # builds, installs, veth + eBPF attach check
```

## Observe-only eBPF

Netlink covers link, address, and route. It does **not** see silent stack drops or TCP retransmit/RST. With `--features ebpf`, the same hook contract gets three more sources — no XDP/TC deny, no DNS/SNI, no process attribution.

| Kernel source | Hook directory |
|---------------|----------------|
| `skb:kfree_skb` | `/etc/netevd/drops.d/` |
| `tcp:tcp_retransmit_skb` | `/etc/netevd/tcp-retransmit.d/` |
| `tcp:tcp_*_reset` | `/etc/netevd/tcp-reset.d/` |

```bash
make -C ebpf
cargo build --release --features ebpf
sudo install -Dm644 ebpf/netevd-ebpf.o /usr/lib/netevd/netevd-ebpf.o
sudo install -Dm644 systemd/netevd-ebpf.conf /etc/systemd/system/netevd.service.d/ebpf.conf
```

```yaml
ebpf:
  enabled: true
  drops: true
  tcp_reset: true
  min_count: 8
  reasons_deny: ["NO_SOCKET"]
```

Scripts get `$DROP_REASON`, `$PROTOCOL`, `$SPORT`/`$DPORT`, `$COUNT`, `$JSON`. Metrics: `netevd_ebpf_*`. Full guide: [docs/user/ebpf.md](user/ebpf.md).

## Hooks (headline dirs)

| Directory | Fires when |
|-----------|------------|
| `carrier.d/` / `no-carrier.d/` | Link up / down |
| `routable.d/` | Full L3 connectivity |
| `link-added.d/` / `link-removed.d/` | Interface appears / disappears |
| `address-added.d/` | Address configured |
| `drops.d/` / `tcp-reset.d/` | eBPF observe-only (opt-in) |

All 17 directories, env vars, and `netevd.event.v1` JSON: [docs/hooks-contract.md](hooks-contract.md). Use `01-` / `02-` prefixes for order; non-zero exits are logged and do not block siblings.

Every script gets `$LINK`, `$LINKINDEX`, `$STATE`, `$BACKEND`, `$ADDRESSES` (plus `$JSON` / DHCP fields by backend).

## Policy routing

List an interface under `routing.policy_rules` and netevd:

1. Creates table `1000 + ifindex`  
2. Adds `from <ip>` / `to <ip>` lookup rules  
3. Installs a default via that interface’s gateway  
4. Tears it down when addresses leave  

```bash
$ ip rule list
32765: from 192.168.1.100 lookup 1003

$ ip route show table 1003
default via 192.168.1.1 dev eth1
```

## Configuration

Minimal shape — full template: [config/netevd.example.yaml](https://github.com/zyvorai/zyvor-netevd/blob/main/config/netevd.example.yaml).

```yaml
system:
  backend: "systemd-networkd"    # or NetworkManager | dhclient
monitoring:
  match_patterns: ["eth*", "wg*"]
  exclude: ["lo", "docker*", "veth*"]
hooks:
  debounce_ms: 50
routing:
  policy_rules: ["eth1"]
```

## Security

1. Starts as root, drops to user `netevd`  
2. `CAP_NET_ADMIN` by default; eBPF builds also keep `CAP_BPF`, `CAP_PERFMON`, `CAP_DAC_READ_SEARCH`  
3. Validated interface names / IPs / hostnames — no shell metacharacters  
4. Scripts exec’d directly (not `sh -c`)  
5. systemd hardening (`NoNewPrivileges`, `ProtectSystem=strict`, …); eBPF re-allows `bpf` / `perf_event_open`  

Details: [SECURITY.md](https://github.com/zyvorai/zyvor-netevd/blob/main/SECURITY.md). Operator tooling: `netevd check-config` (line-numbered config diagnostics) and `netevd explain <event>` (what would run, nothing executed): [docs/hardening.md](hardening.md).

## Performance

| Metric | Typical |
|--------|---------|
| RSS idle | 3–5 MB |
| CPU idle | &lt;1 % |
| Netlink event latency | &lt;100 ms |
| Event → script | &lt;10 ms |
| Throughput | 1000+ events/s |

## REST API

Same port as Prometheus (default `9090`):

```bash
curl -s localhost:9090/api/v1/status
curl -s localhost:9090/api/v1/interfaces
curl -s 'localhost:9090/api/v1/events?interface=eth0&limit=20'
curl -N localhost:9090/api/v1/events/stream   # live, Server-Sent Events
netevd events --follow                        # same stream from the CLI
curl -s localhost:9090/metrics
curl -s localhost:9090/health               # liveness, always 200
curl -s localhost:9090/health/ready         # 503 while a check fails
netevd health                               # same, as an exit status
```

### Authentication and TLS

By default the API listens on loopback only, without authentication. To require a token and serve HTTPS:

```yaml
api:
  bind_address: "0.0.0.0"
  tls:  { enabled: true, cert_file: /etc/netevd/tls.crt, key_file: /etc/netevd/tls.key }
  auth: { token_file: /etc/netevd/api.token }   # e.g. openssl rand -hex 32; root:netevd 0640
```

```bash
netevd status --endpoint https://router1:9090 --ca-file ca.pem --token-file ~/.netevd.token
curl --cacert ca.pem -H "Authorization: Bearer $(cat ~/.netevd.token)" https://router1:9090/api/v1/status
```

The CLI also reads `NETEVD_ENDPOINT`, `NETEVD_API_TOKEN_FILE`, `NETEVD_API_TOKEN` and `NETEVD_API_CA_FILE`, and refuses to
send a token over plain HTTP to another host. Details: [docs/hardening.md](hardening.md).

### Testing hooks

```bash
netevd explain routable -l eth0                        # what would run (nothing executed)
sudo -u netevd netevd trigger routable -l eth0         # run it now, with output and exit status
netevd events --outcome failed                         # dispatches where a script failed
```

## Development

```bash
cargo build && cargo test && cargo clippy -- -D warnings
# eBPF unit tests (no CAP_BPF): cargo test --lib ebpf::
```

## Enterprise

- **Support:** SLA · [sales@zyvor.dev](mailto:sales@zyvor.dev)
- **Scope:** self-hosted hooks + policy routing, production rollouts, platform integration
- **Platform:** netevd, netctl, cloud-netconfig, Zyvor Platform

[Pricing](https://zyvor.dev/pricing?utm_source=github&utm_medium=netevd&utm_campaign=readme_edition) · [Contact](https://zyvor.dev/contact?utm_source=github&utm_medium=netevd&utm_campaign=readme_edition) · [docs/enterprise.md](enterprise.md)

## Part of the Zyvor stack

| Product | Role next to netevd |
|---|---|
| **netevd** | Linux network event daemon: netlink and eBPF events into hooks, policy routing, REST and metrics |
| **[netctl](https://github.com/zyvorai/netctl)** | Pairs with netevd: `systemctl`-style network configuration CLI over netlink and systemd D-Bus |
| **[cloud-netconfig](https://github.com/zyvorai/zyvor-cloud-netconfig)** | Pairs with netevd on cloud VMs: secondary IPs and policy routing from cloud metadata |
| **[Netra](https://github.com/zyvorai/zyvor-netra)** | Next to netevd: eBPF network observability and leased emergency network control for Linux and Kubernetes |

Enterprise rollouts cover netevd together with netctl and cloud-netconfig.

→ [zyvor.dev](https://zyvor.dev)

## Maintainer

Maintained by **Susant Sahani** · [Zyvor AI Labs](https://zyvor.dev/?utm_source=github&utm_medium=netevd&utm_campaign=readme_footer). Issues: [Issues](https://github.com/zyvorai/zyvor-netevd/issues) · [SECURITY.md](https://github.com/zyvorai/zyvor-netevd/blob/main/SECURITY.md).
