# Sidago Mail on a shared host (nginx + Docker Compose)

For a server that already runs other sites. Coolify is not used. nginx on the
host terminates TLS and proxies to the Sidago Mail containers, which listen only
on 127.0.0.1.

## Layout on the server

| Path | Contents |
| --- | --- |
| `/opt/sidago-mail/docker-compose.yml` | copy of `deploy/docker-compose.coolify.yml` |
| `/opt/sidago-mail/docker-compose.override.yml` | copy of `docker-compose.shared-host.yml` (loopback ports) |
| `/opt/sidago-mail/.env` | production values, mode 600. Secrets live here only. |
| `/etc/nginx/sites-available/sidago-mail` | from `nginx/sidago-mail.conf` |
| `/etc/nginx/snippets/sidago-mail-proxy.conf` | from `nginx/snippets/` |
| `/etc/nginx/conf.d/sidago-mail-map.conf` | from `nginx/conf.d/` |
| `/etc/letsencrypt/live/sidago-mail/` | one certificate for all six hostnames |

## Hostnames and ports

| Hostname | Container | Host port |
| --- | --- | --- |
| mailer.sidago-crm.com | web (dashboard) | 18081 |
| mailer-api.sidago-crm.com | backend (API) | 18080 |
| mailer-admin.sidago-crm.com | admin | 18082 |
| mailer-track.sidago-crm.com | tracking | 18083 |
| mailer-realtime.sidago-crm.com | realtime (websocket) | 18084 |
| mailer-forms.sidago-crm.com | forms | 18085 |

The portal is not exposed. It needs `PORTAL_DOMAIN`, which is not set yet.

## Images

No registry is used. Images are built on a workstation and loaded on the server:

```
for n in backend consumer worker forms realtime portal web admin tracking; do ...; done
docker save sidago-mail/<name>:prod ... | gzip > images.tar.gz
# copy to server, then:
gunzip -c images.tar.gz | docker load
```

Build contexts: backend, consumer, worker, forms, realtime, portal use the repo
root with `deploy/docker/<name>.Dockerfile`. web, admin, and tracking use their
own folder (`web/Dockerfile`, `admin/Dockerfile`, `tracking/Dockerfile`).

## Start or update

```
cd /opt/sidago-mail
docker compose -p sidago-mail -f docker-compose.yml -f docker-compose.override.yml config --quiet
docker compose -p sidago-mail -f docker-compose.yml -f docker-compose.override.yml up -d
docker compose -p sidago-mail ps
```

## Required settings that are easy to get wrong

- `SMTP_SECURITY=starttls` with port 587. `tls` is for implicit TLS on port 465.
- `TRUSTED_PROXIES`, `TRACKING_TRUSTED_PROXIES`, `FORMS_TRUSTED_PROXIES` set to
  `172.16.0.0/12`. nginx reaches the containers through Docker's bridge, so
  without this the rate limits and audit IPs see the bridge gateway.
- `AUTH_SECRET` is shared with the realtime service through compose. Do not
  change it on its own.

## First owner account

On first boot the backend prints a single-use setup link in its logs. Read it on
the server and do not paste it into chat:

```
docker compose -p sidago-mail logs backend | grep -i setup
```

## Certificate renewal

The certificate was issued with the webroot method at `/var/www/sidago-mail-acme`.
Port 80 in the site serves `/.well-known/acme-challenge/` from that folder, so
the standard certbot timer can renew it.

## Caveats

- The host has 8 GB RAM and runs other services. Sidago Mail adds about 2.7 GB
  at idle; watch memory when campaigns run.
- Cloudflare records for the six hostnames resolve directly to the server (DNS
  only, not proxied). Turning on the Cloudflare proxy later is a separate change.
- `nginx -t` shows a warning about `http2` in the existing staging site. It was
  there before and is not caused by this setup.
