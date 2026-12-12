---
title: "A black screen after sleep: chasing an NVIDIA resume hang"
summary: Waking my Linux desktop left a black screen. The obvious fix made it worse; the real one was a single module option.
tags: [linux, nvidia, debugging]
draft: true
---

My Linux desktop (Kubuntu on Wayland, with an older NVIDIA GTX 1070) went to sleep fine. Waking it up was the problem: the machine came back, but the screen stayed black. This post is how I tracked it down, the fix I nearly kept, and the one-line change that actually solved it.

## Finding where it hangs

The first look at the logs after a forced reboot showed nothing useful. Nothing crashed; something just stopped. So I made the system tell me what was stuck:

- **A shorter hung-task timeout.** The kernel warns when a task is blocked for too long, 120 seconds by default. Dropping `kernel.hung_task_timeout_secs` to 30 made the warning show up while I was still waiting at the black screen.
- **Magic SysRq on.** With `kernel.sysrq = 1`, I could make the kernel dump blocked tasks to the log, and reboot cleanly, from the keyboard even with no picture.

Both are a temporary `sysctl.d` file, removed once the bug was fixed.

With that in place, the trace pointed at the same spot every time. On resume, systemd runs NVIDIA's `nvidia-resume` service, whose script writes `resume` to `/proc/driver/nvidia/suspend`. That write never returned. The driver was hanging inside its own resume step, silently.

## The fix that wasn't

NVIDIA's suspend and resume services are optional, so the tempting fix was to turn them off: disable `nvidia-suspend`, `nvidia-resume` and `nvidia-hibernate`, and set `NVreg_PreserveVideoMemoryAllocations=0` so the driver stops trying to save video memory across sleep.

It worked, in the sense that the screen came back. But the desktop came back damaged: pixelation, trails behind moving windows, and `Xid 13` GPU errors in the kernel log.

That makes sense once you know what those services do. They save the GPU's video memory before sleep and restore it after. A Wayland compositor keeps its surfaces in video memory and expects them to survive, so without the services it wakes up pointing at garbage. I had swapped a black screen for a broken one.

I reverted it. I also tried `SYSTEMD_SLEEP_FREEZE_USER_SESSIONS=false`, which stops systemd from freezing user processes during sleep, in case the freeze was getting in the driver's way. It made no difference, so it went too.

## The fix that was

The services weren't the problem; something was getting in their way. One suspect sits right in that path: recent NVIDIA drivers turn on `fbdev` in the `nvidia_drm` module by default, so the NVIDIA driver also runs the framebuffer behind the text consoles. Turning that off is one line:

```bash
# /etc/modprobe.d/zz-nvidia-drm-nofbdev.conf
options nvidia_drm fbdev=0
```

The module loads early, so the initramfs needs rebuilding with `sudo update-initramfs -u`, then a reboot.

After that, sleep and wake were clean: the services enabled, video memory preserved, no `Xid` errors, and the desktop intact. I ran it through repeated sleep and wake cycles before calling it fixed.

I can't say exactly why the framebuffer console made the resume step hang, only that the hang is gone with it off and comes back with it on. The trade-off is small: the text consoles (Ctrl+Alt+F3) now run on the kernel's basic `simpledrm` driver instead of the NVIDIA card, and I never use them.

## What I took from it

- **Make the system tell you where it's stuck.** A shorter hung-task timeout and SysRq turned "it doesn't wake up" into one blocked write.
- **Distrust a fix that moves the symptom.** Disabling the resume services made waking work and broke the desktop. That was a sign the services were doing their job and the real cause was elsewhere.
- **Suspect the newer, less-travelled code.** The well-used suspend path was fine; a recent driver default was the culprit.
- **Clean up the debugging.** The temporary sysctl settings and the failed experiments were all reverted, so the final setup has exactly one change.

One more note for older cards: the GTX 1070 is a Pascal card, and NVIDIA supports Pascal only up to the 580 driver series. I'm staying on that branch, and I check `nvidia-smi` after every kernel update, since the kernel modules and the driver update together.

*This post was drafted with AI assistance and reviewed and edited by me.*
