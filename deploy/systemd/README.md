# systemd units for a Docker-free install

One unit per Michael Mail process, for a host where the binaries were built from
source and installed under `/opt/michaelmail`. The step-by-step guide that uses
them is [Deploying without Docker](https://docs.michaelmail.invalid/development/bare-metal/).

| Unit | Runs | Reads |
|------|------|-------|
| `michaelmail-backend.service` | `/opt/michaelmail/bin/backend` | `/etc/michaelmail/michaelmail.env` |
| `michaelmail-forms.service` | `/opt/michaelmail/bin/forms` | `/etc/michaelmail/michaelmail.env` |
| `michaelmail-consumer.service` | `/opt/michaelmail/bin/consumer` | `/etc/michaelmail/michaelmail.env` |
| `michaelmail-tracking.service` | `/opt/michaelmail/bin/tracking` | `/etc/michaelmail/michaelmail.env` |
| `michaelmail-realtime.service` | `/opt/michaelmail/realtime/bin/realtime start` | `/etc/michaelmail/michaelmail.env` |
| `michaelmail-worker.service` | `/opt/michaelmail/bin/worker` | `/etc/michaelmail/worker.env` |
| `michaelmail-updater.service` | `/opt/michaelmail/bin/updater` | `/etc/michaelmail/updater.env` |

Every unit runs as the unprivileged `michaelmail` user, may write only under
`/var/lib/michaelmail` (blob storage), and restarts on failure. Copy them to
`/etc/systemd/system/`, then `systemctl daemon-reload` and
`systemctl enable --now` the ones this host runs. Paths are plain strings, so
`sed` them if you install somewhere other than `/opt/michaelmail`.

`deploy/config/env.example` is the template for `michaelmail.env`; the worker env
file is what `POST /api/v1/workers/enroll` returns for an enrollment token.

`michaelmail-updater.service` is the exception to the unprivileged rule: it runs as
the user who owns the checkout (`deploy` in the unit; change it) and drives
`scripts/upgrade-bare-metal.sh`, which builds unprivileged and then runs
`michaelmail-install-release.sh` (installed root-owned at
`/usr/local/sbin/michaelmail-install-release`) through sudo. That installer takes no
arguments, touches only fixed paths and refuses symlinks, and is the single
command to allow in sudoers. `updater.env` holds only `UPDATER_TOKEN` (the
backend's `INTERNAL_API_TOKEN`). See
[Updates](https://docs.michaelmail.invalid/development/updates/).
