<a id="readme-top"></a>

[![Contributors][contributors-shield]][contributors-url]
[![Forks][forks-shield]][forks-url]
[![Stargazers][stars-shield]][stars-url]
[![Issues][issues-shield]][issues-url]
[![MIT License][license-shield]][license-url]
[![LinkedIn][linkedin-shield]][linkedin-url]

<div align="center">
  <h1>Random Quote Generator</h1>
  <p><b>A new quote on every click, typed out as you watch and ready to share.</b></p>
  <p>
    <a href="https://randomquotegenerator-psi.vercel.app/"><strong>View Demo »</strong></a>
    &nbsp;·&nbsp;
    <a href="https://github.com/omunite215/FCC-Random-Quote-Generator/issues/new?labels=bug">Report Bug</a>
    &nbsp;·&nbsp;
    <a href="https://github.com/omunite215/FCC-Random-Quote-Generator/issues/new?labels=enhancement">Request Feature</a>
  </p>
</div>

<details>
  <summary>Table of Contents</summary>
  <ol>
    <li><a href="#about-the-project">About The Project</a>
      <ul><li><a href="#built-with">Built With</a></li></ul>
    </li>
    <li><a href="#features">Features</a></li>
    <li><a href="#getting-started">Getting Started</a>
      <ul>
        <li><a href="#prerequisites">Prerequisites</a></li>
        <li><a href="#installation">Installation</a></li>
      </ul>
    </li>
    <li><a href="#usage">Usage</a></li>
    <li><a href="#architecture">Architecture</a></li>
    <li><a href="#contributing">Contributing</a></li>
    <li><a href="#license">License</a></li>
    <li><a href="#contact">Contact</a></li>
    <li><a href="#acknowledgments">Acknowledgments</a></li>
  </ol>
</details>

## About The Project

<p align="center"><img src="public/screenshot.png" alt="Random Quote Generator showing a quote with copy and share buttons" width="800" /></p>

This app shows a random quote, types it out letter by letter, and lets you copy or
share it in one click. I built it for the freeCodeCamp Front End Development Libraries
certification, and it was my first React project. It has since moved to TypeScript, Bun
and the Farm bundler, with the API key kept on the server.

Live demo: [randomquotegenerator-psi.vercel.app](https://randomquotegenerator-psi.vercel.app/)

<p align="right">(<a href="#readme-top">back to top</a>)</p>

### Built With

[![React][React-badge]][React-url]
[![TypeScript][TS-badge]][TS-url]
[![Farm][Farm-badge]][Farm-url]
[![Bun][Bun-badge]][Bun-url]
[![Bootstrap][BS-badge]][BS-url]
[![React Query][RQ-badge]][RQ-url]
[![Axios][Axios-badge]][Axios-url]
[![Vercel][Vercel-badge]][Vercel-url]

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Features

- **Random quotes** from API Ninjas, with a new one on every click.
- **Typewriter effect** that types the quote first, then the author.
- **Random theme color**, picked from seven Bootstrap colors when you change the quote.
- **Copy and share** buttons for the clipboard, WhatsApp and Tumblr.
- **Loading and error states** for slow or failed requests.
- **Server-side API key.** The browser calls `/api/quote` and never sees the key.
- **Security headers** on every response, including a strict Content Security Policy.
- **Responsive layout** built on Bootstrap 5.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) v1.3 or newer
- [Node.js](https://nodejs.org) v22 or newer, which Farm's CLI runs on
- A free [API Ninjas](https://api-ninjas.com/api/quotes) key

### Installation

```bash
# 1. Clone the repo
git clone https://github.com/omunite215/FCC-Random-Quote-Generator.git
cd FCC-Random-Quote-Generator

# 2. Install dependencies
bun install

# 3. Create .env, then replace the placeholder with your API Ninjas key
cp .env.example .env

# 4. Start the dev server (http://localhost:9000)
bun start
```

Other scripts:

```bash
bun run build       # production build in dist/
bun run preview     # serve dist/ with the production headers (http://localhost:1911)
bun run typecheck   # check the types
bun run test        # run the tests
```

To deploy your own copy on Vercel, import the repo, set the build command to
`bun run build` and the output directory to `dist`, then add `API_NINJAS_KEY` as an
environment variable.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Usage

- **Change Quote** fetches another quote and picks a new theme color.
- **Copy to Clipboard** copies the quote with its author.
- **Share on Whatsapp** opens the WhatsApp app with the quote filled in.
- **Share on Tumblr** opens a new Tumblr post in another tab.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Architecture

<p align="center"><img src="public/architecture.drawio.png" alt="System architecture diagram" width="900" /></p>

`main.tsx` keeps the current quote in React Query and asks `quote.service.ts` for a new one
on each click. The service calls `/api/quote`, a Vercel function that adds the API Ninjas
key, checks the reply and returns only the quote and its author.

Farm is set to bundle only environment variables that start with `PUBLIC_`, so the key can't
end up in the browser. One of the tests builds the app with a fake key and fails if it shows
up in the output.

The security headers live in `vercel.json`. The Content Security Policy blocks any host it
doesn't list, so a new external script, image or font has to be added there first.

```
api/            quote.ts, the function that talks to API Ninjas
public/         icons, logo and README images
scripts/        preview.ts, a local server with the production headers
src/
  main.tsx      state and data fetching
  components/   Header, Quote, Buttons, Loading, Toasts
  services/     quote.service.ts
  utils/        toggleColor.ts
tests/          API function, service, error state, bundle and local servers
farm.config.ts
vercel.json
```

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Contributing

Contributions make the open-source community a great place to learn and build. Any contributions you make are **greatly appreciated**.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a pull request

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## License

Distributed under the MIT License. See [`LICENSE`](LICENSE) for more information.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Contact

Om Patel

[![GitHub][github-shield]][github-url]
[![LinkedIn][linkedin-shield]][linkedin-url]
[![Instagram][instagram-shield]][instagram-url]
[![Portfolio][portfolio-shield]][portfolio-url]
[![Email][email-shield]][email-url]

Project link: [https://github.com/omunite215/FCC-Random-Quote-Generator](https://github.com/omunite215/FCC-Random-Quote-Generator)

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Acknowledgments

- [freeCodeCamp](https://www.freecodecamp.org/) for the project brief
- [API Ninjas](https://api-ninjas.com/api/quotes) for the quotes
- [React Bootstrap](https://react-bootstrap.netlify.app/) for the components
- [Best README Template](https://github.com/othneildrew/Best-README-Template)
- [Shields.io](https://shields.io)
- [Img Shields](https://simpleicons.org) for tech-stack logos

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<div align="center">
  <br />
  <img src="public/mylogo.png" alt="Om Patel logo" width="200" />
  <p><sub>Built by Om Patel</sub></p>
</div>

<!-- MARKDOWN LINKS & IMAGES -->
[contributors-shield]: https://img.shields.io/github/contributors/omunite215/FCC-Random-Quote-Generator.svg?style=for-the-badge
[contributors-url]: https://github.com/omunite215/FCC-Random-Quote-Generator/graphs/contributors
[forks-shield]: https://img.shields.io/github/forks/omunite215/FCC-Random-Quote-Generator.svg?style=for-the-badge
[forks-url]: https://github.com/omunite215/FCC-Random-Quote-Generator/network/members
[stars-shield]: https://img.shields.io/github/stars/omunite215/FCC-Random-Quote-Generator.svg?style=for-the-badge
[stars-url]: https://github.com/omunite215/FCC-Random-Quote-Generator/stargazers
[issues-shield]: https://img.shields.io/github/issues/omunite215/FCC-Random-Quote-Generator.svg?style=for-the-badge
[issues-url]: https://github.com/omunite215/FCC-Random-Quote-Generator/issues
[license-shield]: https://img.shields.io/github/license/omunite215/FCC-Random-Quote-Generator.svg?style=for-the-badge
[license-url]: https://github.com/omunite215/FCC-Random-Quote-Generator/blob/main/LICENSE

[github-shield]: https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white
[github-url]: https://github.com/omunite215
[linkedin-shield]: https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white
[linkedin-url]: https://www.linkedin.com/in/om-patel-ai
[instagram-shield]: https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white
[instagram-url]: https://www.instagram.com/_21omp/
[portfolio-shield]: https://img.shields.io/badge/Portfolio-000000?style=for-the-badge&logo=vercel&logoColor=white
[portfolio-url]: https://portfolio-jade-gamma-13.vercel.app
[email-shield]: https://img.shields.io/badge/Email-EA4335?style=for-the-badge&logo=gmail&logoColor=white
[email-url]: mailto:omunite21@gmail.com

[React-badge]: https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB
[React-url]: https://react.dev
[TS-badge]: https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white
[TS-url]: https://www.typescriptlang.org
[Farm-badge]: https://img.shields.io/badge/Farm-6F1A5F?style=for-the-badge
[Farm-url]: https://www.farmfe.org
[Bun-badge]: https://img.shields.io/badge/Bun-000000?style=for-the-badge&logo=bun&logoColor=white
[Bun-url]: https://bun.sh
[BS-badge]: https://img.shields.io/badge/Bootstrap-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white
[BS-url]: https://getbootstrap.com
[RQ-badge]: https://img.shields.io/badge/React_Query-FF4154?style=for-the-badge&logo=reactquery&logoColor=white
[RQ-url]: https://tanstack.com/query
[Axios-badge]: https://img.shields.io/badge/Axios-5A29E4?style=for-the-badge&logo=axios&logoColor=white
[Axios-url]: https://axios-http.com
[Vercel-badge]: https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white
[Vercel-url]: https://vercel.com
