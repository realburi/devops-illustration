# DevOps, illustrated

Small interactive simulations of how software gets from code to running servers.

**[Open the site](https://devops.bburi.dev/)**

![The load balancing page, with requests moving to three servers](docs/screenshot.png)

| Page | What you can try |
| --- | --- |
| [DNS and HTTPS](https://devops.bburi.dev/dns.html) | Follow the signs to a shop, move it, and see who still walks to the old one. Ends with a challenge |
| [Load balancing](https://devops.bburi.dev/load-balancer.html) | Add servers, change their weight and speed, and break one. Compare four methods. Ends with a challenge |
| [Caching and CDNs](https://devops.bburi.dev/caching.html) | Choose what a CDN and browsers may keep, then change the price and see who gets the old one. Ends with a challenge |
| [Git](https://devops.bburi.dev/git.html) | Every commit is a wagon. Branch, merge and solve a conflict while a colleague changes the same page. Ends with a challenge |
| [Testing](https://devops.bburi.dev/testing.html) | Put mistakes on a belt, and see which tests stop them. Ends with a challenge |
| [Containers](https://devops.bburi.dev/containers.html) | Build an image, edit something, and see which layers are reused |
| [Build an image](https://devops.bburi.dev/image.html) | Stack the lines of a Dockerfile, and see what every order costs you |
| [CI/CD](https://devops.bburi.dev/cicd.html) | Break the build, a test or production itself, then roll back |
| [Build a pipeline](https://devops.bburi.dev/pipeline.html) | Snap blocks together, and see which bad changes get through |
| [Monitoring](https://devops.bburi.dev/monitoring.html) | Cause a problem, see which alert fires, and find the cause in the logs |
| [Databases and backups](https://devops.bburi.dev/databases.html) | Crash a server or delete every order, and see what a copy, a backup and a log can bring back. Ends with a challenge |
| [Infrastructure as Code](https://devops.bburi.dev/iac.html) | Pick resources, apply, and see only the difference change. Then undo a change someone made by hand |
| [Build a network](https://devops.bburi.dev/network.html) | Place servers and firewalls, and see who gets in |
| [Ansible](https://devops.bburi.dev/ansible.html) | Build a playbook from blocks, run it on two servers, then break them and repair them. Ends with a challenge |
| [Kubernetes](https://devops.bburi.dev/kubernetes.html) | Delete pods, turn off a server, and roll out a broken version. Ends with a challenge |
| [Fill a cluster](https://devops.bburi.dev/cluster.html) | Fit pods onto servers, then lose one |
| [On call](https://devops.bburi.dev/on-call.html) | A game: sixteen incidents in five shifts, from your first day to a surprise shift |

Everything is simulated in the browser. Nothing connects to a real server.

## Run it locally

Plain HTML, CSS and JavaScript, with nothing to install or build. Open `index.html`, or start a local server:

```bash
python3 -m http.server 8000
```

Each page has its own script at the bottom of its HTML file. `styles.css` and `site.js` are shared.

Every push to `main` is published with GitHub Pages.

The font is [Onest](https://fonts.google.com/specimen/Onest), under the SIL Open Font License 1.1.
