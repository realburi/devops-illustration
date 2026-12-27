# DevOps, illustrated

Small interactive simulations of how software gets from code to running servers.

**[Open the site](https://realburi.github.io/devops-illustration/)**

![The load balancing page, with requests moving to three servers](docs/screenshot.png)

| Page | What you can try |
| --- | --- |
| [Infrastructure as Code](https://realburi.github.io/devops-illustration/iac.html) | Pick resources, apply, and see only the difference change |
| [Ansible](https://realburi.github.io/devops-illustration/ansible.html) | Run a playbook twice, then repair a server someone edited by hand |
| [Containers](https://realburi.github.io/devops-illustration/containers.html) | Build an image, edit something, and see which layers are reused |
| [CI/CD](https://realburi.github.io/devops-illustration/cicd.html) | Push a broken change and see it stopped before production |
| [Kubernetes](https://realburi.github.io/devops-illustration/kubernetes.html) | Delete pods, turn off a server, and roll out a broken version |
| [Load balancing](https://realburi.github.io/devops-illustration/load-balancer.html) | Compare five methods and take a server down |
| [Monitoring](https://realburi.github.io/devops-illustration/monitoring.html) | Cause a problem and find out which alert fires |

Everything is simulated in the browser. Nothing connects to a real server.

## Run it locally

Plain HTML, CSS and JavaScript, with nothing to install or build. Open `index.html`, or start a local server:

```bash
python3 -m http.server 8000
```

Each page has its own script at the bottom of its HTML file. `styles.css` and `site.js` are shared.

Every push to `main` is published with GitHub Pages.

The font is [Onest](https://fonts.google.com/specimen/Onest), under the SIL Open Font License 1.1.
