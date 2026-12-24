# Michael Mail

Email warmup and campaign platform. Customised and packaged by Michael, based on
the open-source project [Warmbly](https://github.com/warmbly/warmbly).

- **Warmup:** your own mailboxes send, open and reply to each other automatically.
- **Campaigns:** multi-step email sequences sent across many mailboxes in turn, with a daily cap per mailbox.
- **One inbox** for all replies, plus open and click tracking.

## Install

Follow **`INSTALL.txt`** to run it on a VPS with Docker.

## Good to know

- Warmup on this server pairs only your own mailboxes. The original project says
  this is much less effective than a large shared pool, and that pool is not
  open to new self-hosted servers. Inbox placement is not guaranteed.
- Google and Microsoft can limit or suspend mailboxes that send unsolicited
  email. Follow their rules and the email laws in the countries you send to.
- Links to `michaelmail.invalid` are placeholders and do not open. The
  documentation source is in `docs/`.
- To follow upstream fixes, compare with Warmbly from commit `18bc509d3`
  (21 December 2026).

## Licence

Apache License 2.0, copyright 2026 Mindroot Ltd. The web dashboard (`web/`) is
also available under the MIT License, copyright 2025 Warmbly. You may use,
change and redistribute the code if you keep `LICENSE`, `web/LICENSE` and
`NOTICE`. The software comes without warranty.
