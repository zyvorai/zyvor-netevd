window.BENCHMARK_DATA = {
  "lastUpdate": 1798840989463,
  "repoUrl": "https://github.com/zyvorai/zyvor-netevd",
  "entries": {
    "Rust Benchmarks": [
      {
        "commit": {
          "author": {
            "email": "ssahani@gmail.com",
            "name": "Susant Sahani",
            "username": "ssahani"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "599ef4ced5f957de0871ade7839ad596c372d58a",
          "message": "feat: API TLS and token auth, health checks, hook trigger, script results; fix CI (#159)\n\nSecurity fix: api.tls was parsed and validated but ignored, so the API was\nserved as plain HTTP. It is now served over TLS, and is not started at all\nwhen configured TLS or token material cannot be loaded.\n\n- API bearer-token authentication; /health and /health/ready stay public\n- CLI: https endpoints, --ca-file, --token-file, truncated-response checks\n- Live /health, new /health/ready and `netevd health`\n- `netevd trigger`: run hook scripts for a synthetic or recorded event\n- Journal, events API and CLI record per-script results; a failing script\n  makes the dispatch \"failed\"; outcome filter\n- Script and daemon gauge metrics are now updated\n- Interfaces and routes API read real kernel data\n- Fix clashing short options in `netevd events` (-o format, -n tail)\n- Fix Kubernetes ConfigMap keys and probes\n- CI: container zombie test, functional test binary lookup, lychee install,\n  link-time memory\n- Dependencies: rustls, tokio-rustls, rustls-native-certs, ring, subtle,\n  rcgen (dev); cargo update\n\nCo-authored-by: Claude Sonnet 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-25T13:33:14+05:30",
          "tree_id": "8d8f8b91d9097f9529e6b72b1a8879e97e4ce46b",
          "url": "https://github.com/zyvorai/zyvor-netevd/commit/599ef4ced5f957de0871ade7839ad596c372d58a"
        },
        "date": 1795594303312,
        "tool": "cargo",
        "benches": [
          {
            "name": "validate_interface_name",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "sanitize_env_value",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "interface_selector_allows",
            "value": 162673,
            "range": "± 978",
            "unit": "ns/iter"
          },
          {
            "name": "hook_event_to_json",
            "value": 298,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "hook_event_to_env",
            "value": 742,
            "range": "± 4",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ssahani@gmail.com",
            "name": "Susant Sahani",
            "username": "ssahani"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e6a1cbeb8528b3a2adca55dae8bd7bc681ab28c6",
          "message": "Brand: update Zyvor logo files to logo v2 (#164)\n\nCo-authored-by: Claude Sonnet 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-11T15:18:54+05:30",
          "tree_id": "80a856c403c475f74eeed518047d2219591f165e",
          "url": "https://github.com/zyvorai/zyvor-netevd/commit/e6a1cbeb8528b3a2adca55dae8bd7bc681ab28c6"
        },
        "date": 1796983969829,
        "tool": "cargo",
        "benches": [
          {
            "name": "validate_interface_name",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "sanitize_env_value",
            "value": 33,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "interface_selector_allows",
            "value": 195839,
            "range": "± 2925",
            "unit": "ns/iter"
          },
          {
            "name": "hook_event_to_json",
            "value": 341,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "hook_event_to_env",
            "value": 832,
            "range": "± 12",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ssahani@gmail.com",
            "name": "Susant Sahani",
            "username": "ssahani"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d82d62761c01c573f822c2c3c8c2440e658741dd",
          "message": "fix(deps): update serde_json for RUSTSEC-2026-0649/0650/0659; replace yanked releases (#178)\n\nserde_json 1.0.154 -> 1.0.157, serde/serde_core/serde_derive 1.0.229 -> 1.0.230,\npin-project-lite 0.2.18 -> 0.2.19 (lockfile only).\n\nCo-authored-by: Claude Sonnet 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-25T17:07:19+05:30",
          "tree_id": "171e745655c39a426db45aa137403200aa7e5ba2",
          "url": "https://github.com/zyvorai/zyvor-netevd/commit/d82d62761c01c573f822c2c3c8c2440e658741dd"
        },
        "date": 1798203226207,
        "tool": "cargo",
        "benches": [
          {
            "name": "validate_interface_name",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "sanitize_env_value",
            "value": 36,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "interface_selector_allows",
            "value": 187721,
            "range": "± 5508",
            "unit": "ns/iter"
          },
          {
            "name": "hook_event_to_json",
            "value": 344,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "hook_event_to_env",
            "value": 851,
            "range": "± 14",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ssahani@gmail.com",
            "name": "Susant Sahani",
            "username": "ssahani"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fb40b52abd54f04b14c2f41ff92f1be2f775f7cc",
          "message": "docs: fix the Free Use Addendum link that breaks the strict docs build (#181)\n\nCo-authored-by: Claude Sonnet 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-25T18:45:49+05:30",
          "tree_id": "dd81931eb666c644bc0d83e1aa55251ded5fcae9",
          "url": "https://github.com/zyvorai/zyvor-netevd/commit/fb40b52abd54f04b14c2f41ff92f1be2f775f7cc"
        },
        "date": 1798209942764,
        "tool": "cargo",
        "benches": [
          {
            "name": "validate_interface_name",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "sanitize_env_value",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "interface_selector_allows",
            "value": 142924,
            "range": "± 8413",
            "unit": "ns/iter"
          },
          {
            "name": "hook_event_to_json",
            "value": 209,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "hook_event_to_env",
            "value": 523,
            "range": "± 1",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ssahani@gmail.com",
            "name": "Susant Sahani",
            "username": "ssahani"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b85546a9a0fa7546584214683c689071ac07a67f",
          "message": "Use the current Zyvor logo on the share cards (#183)\n\nCo-authored-by: Claude Sonnet 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-25T19:59:57+05:30",
          "tree_id": "fef65be20a523a82dba00991450fa7e6cf0e62e8",
          "url": "https://github.com/zyvorai/zyvor-netevd/commit/b85546a9a0fa7546584214683c689071ac07a67f"
        },
        "date": 1798211681661,
        "tool": "cargo",
        "benches": [
          {
            "name": "validate_interface_name",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "sanitize_env_value",
            "value": 28,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "interface_selector_allows",
            "value": 153254,
            "range": "± 466",
            "unit": "ns/iter"
          },
          {
            "name": "hook_event_to_json",
            "value": 275,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "hook_event_to_env",
            "value": 649,
            "range": "± 3",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ssahani@gmail.com",
            "name": "Susant Sahani",
            "username": "ssahani"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "86671da3d5cef66f7fe17fa8bdf01f78ee49888d",
          "message": "chore: bring CI actions and dependencies up to date (#184)\n\nCo-authored-by: Claude Sonnet 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-26T02:14:21+05:30",
          "tree_id": "45090ba7e179aadd45a2011a117f7e3129fadb9f",
          "url": "https://github.com/zyvorai/zyvor-netevd/commit/86671da3d5cef66f7fe17fa8bdf01f78ee49888d"
        },
        "date": 1798237222972,
        "tool": "cargo",
        "benches": [
          {
            "name": "validate_interface_name",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "sanitize_env_value",
            "value": 29,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "interface_selector_allows",
            "value": 186231,
            "range": "± 680",
            "unit": "ns/iter"
          },
          {
            "name": "hook_event_to_json",
            "value": 349,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "hook_event_to_env",
            "value": 807,
            "range": "± 8",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3f517c0d7dfdce5674b79a997a7567179aa19f58",
          "message": "chore(deps): Bump netlink-packet-core from 0.9.0 to 1.0.0 (#165)\n\nBumps [netlink-packet-core](https://github.com/rust-netlink/netlink-packet-core) from 0.9.0 to 1.0.0.\n- [Release notes](https://github.com/rust-netlink/netlink-packet-core/releases)\n- [Changelog](https://github.com/rust-netlink/netlink-packet-core/blob/main/CHANGELOG)\n- [Commits](https://github.com/rust-netlink/netlink-packet-core/compare/v0.9.0...v1.0.0)\n\n---\nupdated-dependencies:\n- dependency-name: netlink-packet-core\n  dependency-version: 1.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-28T00:44:10+05:30",
          "tree_id": "027179b9bd6a08fcc2a66e937f3049ec339b6f59",
          "url": "https://github.com/zyvorai/zyvor-netevd/commit/3f517c0d7dfdce5674b79a997a7567179aa19f58"
        },
        "date": 1798399465188,
        "tool": "cargo",
        "benches": [
          {
            "name": "validate_interface_name",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "sanitize_env_value",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "interface_selector_allows",
            "value": 136201,
            "range": "± 507",
            "unit": "ns/iter"
          },
          {
            "name": "hook_event_to_json",
            "value": 205,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "hook_event_to_env",
            "value": 540,
            "range": "± 2",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ssahani@gmail.com",
            "name": "Susant Sahani",
            "username": "ssahani"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d84b7b143ca4a2024d49e23f3f527e2e254cef1e",
          "message": "fix(deps): require zbus 6.9 (RUSTSEC-2026-0724) (#185)\n\nA message with an unknown header field could cut netevd off from D-Bus.\n\nCo-authored-by: Claude Sonnet 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-28T07:08:26+05:30",
          "tree_id": "9ab554735436fb8155ce9b593903f29937aaad8b",
          "url": "https://github.com/zyvorai/zyvor-netevd/commit/d84b7b143ca4a2024d49e23f3f527e2e254cef1e"
        },
        "date": 1798422166128,
        "tool": "cargo",
        "benches": [
          {
            "name": "validate_interface_name",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "sanitize_env_value",
            "value": 41,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "interface_selector_allows",
            "value": 167337,
            "range": "± 5645",
            "unit": "ns/iter"
          },
          {
            "name": "hook_event_to_json",
            "value": 267,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "hook_event_to_env",
            "value": 677,
            "range": "± 5",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ssahani@gmail.com",
            "name": "Susant Sahani",
            "username": "ssahani"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1cb0e4ba70e3eb76ad400b381f391e1f4e289d5c",
          "message": "docs: rebuild the user PDFs; the install tarball link was 404 (#188)\n\nThe HTML and PDF were built from older sources. The PDF builder now drops\nsite front matter instead of printing it as headings. It was run without the\npage-index generators, which would have removed hand-written entries.\n\nCo-authored-by: Claude Sonnet 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-31T19:18:32+05:30",
          "tree_id": "49b346193961ccf0f4eaea5b7c0534128e0b6015",
          "url": "https://github.com/zyvorai/zyvor-netevd/commit/1cb0e4ba70e3eb76ad400b381f391e1f4e289d5c"
        },
        "date": 1798731302875,
        "tool": "cargo",
        "benches": [
          {
            "name": "validate_interface_name",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "sanitize_env_value",
            "value": 34,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "interface_selector_allows",
            "value": 128581,
            "range": "± 1531",
            "unit": "ns/iter"
          },
          {
            "name": "hook_event_to_json",
            "value": 206,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "hook_event_to_env",
            "value": 514,
            "range": "± 15",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a499e2c479d3e3f48210c03413e7dfb70dbb50c8",
          "message": "chore(deps): Bump tokio from 1.55.0 to 1.55.1 (#186)\n\nBumps [tokio](https://github.com/tokio-rs/tokio) from 1.55.0 to 1.55.1.\n- [Release notes](https://github.com/tokio-rs/tokio/releases)\n- [Commits](https://github.com/tokio-rs/tokio/compare/tokio-1.55.0...tokio-1.55.1)\n\n---\nupdated-dependencies:\n- dependency-name: tokio\n  dependency-version: 1.55.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2027-01-01T13:10:38+05:30",
          "tree_id": "c27c390f7e0c0ba0c9d6a2fe6c6c83d90e227bd2",
          "url": "https://github.com/zyvorai/zyvor-netevd/commit/a499e2c479d3e3f48210c03413e7dfb70dbb50c8"
        },
        "date": 1798790802052,
        "tool": "cargo",
        "benches": [
          {
            "name": "validate_interface_name",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "sanitize_env_value",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "interface_selector_allows",
            "value": 135413,
            "range": "± 6846",
            "unit": "ns/iter"
          },
          {
            "name": "hook_event_to_json",
            "value": 222,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "hook_event_to_env",
            "value": 555,
            "range": "± 2",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "095188fbf9714e4c1847a2a62654ae125dc384d9",
          "message": "chore(deps): Bump thiserror from 2.0.24 to 2.0.27 (#187)\n\nBumps [thiserror](https://github.com/dtolnay/thiserror) from 2.0.24 to 2.0.27.\n- [Release notes](https://github.com/dtolnay/thiserror/releases)\n- [Commits](https://github.com/dtolnay/thiserror/compare/2.0.24...2.0.27)\n\n---\nupdated-dependencies:\n- dependency-name: thiserror\n  dependency-version: 2.0.27\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2027-01-01T13:10:48+05:30",
          "tree_id": "cfa42f36da94a5351dcf2b9b2fa4087ce940ed49",
          "url": "https://github.com/zyvorai/zyvor-netevd/commit/095188fbf9714e4c1847a2a62654ae125dc384d9"
        },
        "date": 1798790831045,
        "tool": "cargo",
        "benches": [
          {
            "name": "validate_interface_name",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "sanitize_env_value",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "interface_selector_allows",
            "value": 190455,
            "range": "± 3316",
            "unit": "ns/iter"
          },
          {
            "name": "hook_event_to_json",
            "value": 357,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "hook_event_to_env",
            "value": 829,
            "range": "± 11",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ssahani@gmail.com",
            "name": "Susant Sahani",
            "username": "ssahani"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f2bec779e367c6056c5b580fcfba53fa1db0d6d4",
          "message": "fix(deps): update zbus to 6.12.0 for RUSTSEC-2026-0740 (#189)\n\nCo-authored-by: Claude Sonnet 5.6 <noreply@anthropic.com>",
          "timestamp": "2027-01-01T15:13:52+05:30",
          "tree_id": "ffdf20cbd3850bd1b887f6bfccdea94725eada11",
          "url": "https://github.com/zyvorai/zyvor-netevd/commit/f2bec779e367c6056c5b580fcfba53fa1db0d6d4"
        },
        "date": 1798800542560,
        "tool": "cargo",
        "benches": [
          {
            "name": "validate_interface_name",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "sanitize_env_value",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "interface_selector_allows",
            "value": 167801,
            "range": "± 6030",
            "unit": "ns/iter"
          },
          {
            "name": "hook_event_to_json",
            "value": 292,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "hook_event_to_env",
            "value": 695,
            "range": "± 28",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ssahani@gmail.com",
            "name": "Susant Sahani",
            "username": "ssahani"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1d302a39bc5e3aaf77d43cb7250774ac42bd0046",
          "message": "chore: update copyright year to 2027\n\nCo-Authored-By: Claude Sonnet 5.6 <noreply@anthropic.com>",
          "timestamp": "2027-01-01T23:07:59+05:30",
          "tree_id": "9d218f2e14a2151b2abfd798cbffc05a922344e5",
          "url": "https://github.com/zyvorai/zyvor-netevd/commit/1d302a39bc5e3aaf77d43cb7250774ac42bd0046"
        },
        "date": 1798840988553,
        "tool": "cargo",
        "benches": [
          {
            "name": "validate_interface_name",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "sanitize_env_value",
            "value": 21,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "interface_selector_allows",
            "value": 115275,
            "range": "± 4563",
            "unit": "ns/iter"
          },
          {
            "name": "hook_event_to_json",
            "value": 199,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "hook_event_to_env",
            "value": 466,
            "range": "± 23",
            "unit": "ns/iter"
          }
        ]
      }
    ]
  }
}