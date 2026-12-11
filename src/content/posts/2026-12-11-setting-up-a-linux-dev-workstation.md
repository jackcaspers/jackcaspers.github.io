---
title: Turning an old desktop into a Linux dev workstation
summary: Kubuntu on a 2015-era PC with an NVIDIA card, one toolchain manager, private remote access, tested backups and a coding agent that works overnight.
tags: [linux, tooling, homelab]
draft: true
---

I had a desktop from 2015 sitting mostly idle: a quad-core Skylake i5, 16 GB of RAM, a GTX 1070 and one SATA SSD. I turned it into the machine I actually develop on, reachable from my laptop and my phone. This post covers what I set up, what broke, and what I'd do the same way again.

## The base: Kubuntu on Wayland

I went with Kubuntu (Ubuntu's LTS with KDE Plasma) on Wayland. An LTS release means unattended security updates I don't have to think about, and Plasma is a desktop I enjoy using.

The one piece of hardware that needed care was the GPU. NVIDIA's Pascal cards are only supported up to the 580 driver series, so the plan is to stay on that branch for as long as it gets updates, and to check `nvidia-smi` after every kernel upgrade, since the kernel modules and the driver update together.

## The bug: a black screen after sleep

Sleep worked, but waking up left a black screen. The kernel log showed nothing useful, so I traced the resume path step by step. The NVIDIA resume hook (the script that writes `resume` to `/proc/driver/nvidia/suspend`) was hanging silently.

The tempting fix was to turn off NVIDIA's suspend and resume services. That made waking up work, but the Wayland desktop came back corrupted: pixelation, trails and GPU errors in the log. Those services exist for a reason: they save video memory across sleep, which Wayland compositors depend on.

The real fix was one line. Turning off the NVIDIA DRM framebuffer console:

```bash
# /etc/modprobe.d/zz-nvidia-drm-nofbdev.conf
options nvidia_drm fbdev=0
```

followed by `sudo update-initramfs -u` and a reboot. Waking up has been clean since. The only side effect is that the text consoles (Ctrl+Alt+F3) now run on a basic framebuffer driver instead of the NVIDIA card, which I never use anyway.

The lesson I keep relearning: when a "fix" trades one symptom for another, keep looking.

## One tool for language versions

I used to collect version managers: one for Node, one for Go, another for Python. Now there's one:

- **[mise](https://mise.jdx.dev/)** pins Go, Node, Bun and uv per project (a `mise.toml` in the repo) with global defaults shared between my laptop and this machine.
- **uv** for everything Python: projects, tools and Python versions. The system Python belongs to the OS and I don't install anything into it.
- **Bun** for JavaScript where a project doesn't already use npm.
- **rustup** for Rust, as usual.

Keeping the same global config on both machines means a project behaves the same on either.

## Remote access without opening ports

I wanted to reach this machine from my laptop and phone, from anywhere, without exposing anything to the internet. [Tailscale](https://tailscale.com/) gives every device a private address on an encrypted mesh network, and nothing is forwarded on the router.

On top of that:

- **SSH with keys.** The laptop has a dedicated key for this machine, so `ssh desktop` just works.
- **The firewall allows SSH only on the Tailscale interface.** UFW denies everything incoming by default; the one allow rule is port 22 on `tailscale0`. The LAN can't reach SSH at all.
- **Docker gets its own rule.** Docker writes its own iptables rules and bypasses UFW, so `-p 8080:8080` would quietly expose a port to the whole network. I publish ports on `127.0.0.1` only (`-p 127.0.0.1:8080:8080`), and the dev scripts in my repos do the same.
- **Always on.** KDE's default power settings put the PC to sleep, which made it unreachable over Tailscale. Automatic sleep is now off; the screen still locks and blanks when idle.

## Backups I've actually restored

A backup you haven't restored from is a hope, not a backup. The home folder is backed up with Kup (versioned, using bup under the hood) to an external drive, and system snapshots are taken with Timeshift.

Then I tested a restore: I restored a full snapshot onto the backup drive itself (so the restore didn't wear out the SSD) and compared it with the live files. Everything that hadn't changed since the snapshot was byte-identical. The test also turned up a real problem: Kup was on its default schedule and had only run while I was sitting at the desktop. With remote use, that meant days without a backup. It now runs daily.

The SSD is also past its rated write endurance, so I check its SMART data and try to avoid needless heavy writes: no giant caches, no repeated large downloads.

## A coding agent that works overnight

The newest piece: a systemd timer that runs headless Claude Code sessions overnight on a couple of my repos, including this site. Each session follows a written routine:

- Read the repo's to-do list and pick the next item.
- One branch and one pull request per item, with tests, and CI must pass before anything merges.
- Never touch secrets, settings or anything that costs money or goes public; ask instead.
- End the night with a GitHub issue listing what was merged and any questions. I answer in the comments from my phone, and the next session picks up the answers.

It also watches its own usage and stops cleanly before hitting limits, pushing any work in progress so the next session can continue. It's been a good way to make steady progress on side projects without giving up evenings, and writing the rules down forced me to be clear about what "done" means.

## What I'd do again

- Fix root causes, even when a workaround is right there.
- Keep one toolchain manager and share its config across machines.
- Make remote access private by default, and remember that Docker ignores your firewall.
- Restore from backups on purpose, before you need to.
- Write down how the machine is set up. These notes became this post.
