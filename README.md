# RRL Scheduling Solutions: updates

This repository delivers updates to the check-in apps. It holds only program files and the version list: **no student data, accounts or center information** is ever stored here.

- `latest.json`: the newest version of each app (`rrl` = RRL CiS, `kci` = Kumon Check-In (Randolph), `komcs` = KoMCS (Mt. Olive)), with release notes and a SHA-256 fingerprint for each package.
- `packages/`: the update packages. Each app downloads only its own, checks the fingerprint, backs up its data, then installs.

Each center's app checks this list once every few hours. Admins choose when to install (now, tonight, or not this one), or turn on automatic updates in Settings.
