<a id="readme-top"></a>

<!-- PROJECT SHIELDS -->
[![Contributors][contributors-shield]][contributors-url]
[![Forks][forks-shield]][forks-url]
[![Stargazers][stars-shield]][stars-url]
[![Issues][issues-shield]][issues-url]
[![MIT License][license-shield]][license-url]

<!-- PROJECT LOGO -->
<br />
<div align="center">
  <img src="cozy_room.gif" alt="Logo" width="220"> </a>
  <h3 align="center">midnight hours</h3>

  <p align="center">
    A customizable productivity workspace that automatically saves your color-coded tasks and immerses you with ambient library-inspired audio.
    <br />
    <br>
    <a href="https://github.com/aangwang7/study-website">Source Code</a>
    &middot;
    <a href="https://aangwang7.github.io/study-website/">Live Website</a>
    &middot;
    <a href="https://github.com/aangwang7/study-website/issues/new?labels=bug&template=bug-report---.md">Report Bug</a>
    &middot;
    <a href="https://github.com/aangwang7/study-website/issues/new?labels=enhancement&template=feature-request---.md">Request Feature</a>
  </p>
</div>

<!-- TABLE OF CONTENTS -->
<br>
<summary><b>Table of Contents</b></summary>
<ol>
<li>
    <a href="#about-the-project">About The Project</a>
    <ul>
    <li><a href="#built-with">Built With</a></li>
    </ul>
</li>
<li>
    <a href="#getting-started">Getting Started</a>
    <ul>
    <li><a href="#prerequisites">Prerequisites</a></li>
    <li><a href="#installation">Installation</a></li>
    <li><a href="#running-it-in-different-environments">Running It in Different Environments</a></li>
    </ul>
</li>
<li><a href="#usage">Usage</a></li>
<li><a href="#roadmap">Roadmap</a></li>
<li><a href="#contributing">Contributing</a></li>
<li><a href="#license">License</a></li>
<li><a href="#contact">Contact</a></li>
<li><a href="#acknowledgments">Acknowledgments</a></li>
</ol>

<!-- ABOUT THE PROJECT -->
## About The Project
midnight hours is a single-page study website: a cozy animated room, a set of looping ambient soundtracks (rain, fireplace, typing, and more), and a productivity-driven to-do list.

I built this because I loved study websites like [I Miss My Library](https://www.imissmylibrary.com), but I wanted to color-code tasks by subject or priority, rearrange tasks based on urgency, and have all of that save for my next work session.

So midnight hours adds...
- 🎨 **Color-coded tasks:** color code tasks based on your goals (subject, priority, etc.)
- 📌 **Priority preferences:** arrange tasks to matches how you work and think
- 💾 **Persistence across sessions:** your tasks and preferences are still there when you come back

<p align="right">(<a href="#readme-top">back to top</a>)</p>

### Built With

This is a lightweight, dependency-free project. No build step required.

* [![HTML5][HTML5]][HTML5-url]
* [![CSS3][CSS3]][CSS3-url]
* [![JavaScript][JavaScript]][JavaScript-url]
* [Font Awesome](https://fontawesome.com/), [Icons8](https://icons8.com) for icons

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- GETTING STARTED -->
## Getting Started

Because this is a static site (plain HTML/CSS/JS with no framework or bundler), you have a lot of freedom in running it. Below are a few setups depending on your environment.

### Prerequisites

You just need:
* A modern web browser (Chrome, Firefox, Edge, Safari)
* Git, to clone the repo
  ```sh
  git --version
  ```

### Installation

1. Clone the repo
   ```sh
   git clone https://github.com/aangwang7/study-website.git
   ```
2. Move into the project directory
   ```sh
   cd study-website
   ```
3. Open `index.html` in your browser or serve it locally using one of the options below.

### Running It in Different Environments

<details>
<summary><strong>Option A: Just open the file (fastest)</strong></summary>
<br>

Since there's no backend or build step, you can simply double-click `index.html`, or run:

```sh
# macOS
open index.html

# Windows
start index.html

# Linux
xdg-open index.html
```

> **Note:** Some browsers restrict local audio playback (`file://` URLs). If sounds don't play, use one of the local server options below instead.
</details>

<details>
<summary><strong>Option B: VS Code + Live Server (recommended for development)</strong></summary>
<br>

1. Open the project folder in [VS Code](https://code.visualstudio.com/)
2. Install the [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) extension
3. Right-click `index.html` → **Open with Live Server**
4. The site opens at `http://127.0.0.1:5500` (or similar) with hot reload on save
</details>

<details>
<summary><strong>Option C: Python's built-in HTTP server</strong></summary>
<br>

If you have Python installed:

```sh
# Python 3
python3 -m http.server 8000

# then visit
http://localhost:8000
```
</details>

<details>
<summary><strong>Option D: Node.js (http-server or serve)</strong></summary>
<br>

If you have [Node.js](https://nodejs.org/) installed:

```sh
npx http-server .
# or
npx serve .
```

Then open the local URL printed in your terminal (typically `http://localhost:8080` or `http://localhost:3000`).
</details>

<details>
<summary><strong>Option E: Deploy with GitHub Pages</strong></summary>
<br>

Since this is a static site, it deploys directly to GitHub Pages with no build step:

1. Go to your fork's **Settings** → **Pages**
2. Under **Build and deployment**, set **Source** to `Deploy from a branch`
3. Select the `main` branch and `/ (root)` folder
4. Save — your site will be live at `https://<your-username>.github.io/study-website/`
</details>

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- USAGE EXAMPLES -->
## Usage

Once the site is open in your browser...

1. **Add a task:** type into the task input field, use the color picker next to the input to assign the task a color, and press Enter (or click the add button)
2. **Track progress:** tasks move between the **Not Completed** and **Completed** sections as you check them off
3. **Come back later:** your tasks and preferences are saved in your browser and will still be there the next time you open the site
4. **Set the mood:** press play on any of the ambient tracks (Sunny Day, Rainy Day, Reading, Writing, Typing, Chatting, Fireplace) and adjust each one's volume independently (you can mix multiple sounds together to customize your study soundscape)

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- ROADMAP -->
## Roadmap

See the [open issues](https://github.com/aangwang7/study-website/issues) for a full list of proposed features and known issues.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- CONTRIBUTING -->
## Contributing

Contributions make the open source community a great place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

If you have a suggestion that would make this better, please fork the repo and create a pull request. You can also simply open an issue with the tag "enhancement".
Don't forget to give the project a star! Thanks again!

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- LICENSE -->
## License

Distributed under the MIT License. See `LICENSE.txt` for more information.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- CONTACT -->
## Contact

[GitHub](https://github.com/aangwang7)

[Email](mailto:aangwang7@gmail.com)

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- ACKNOWLEDGMENTS -->
## Acknowledgments

* [I Miss My Library](https://www.imissmylibrary.com): the original inspiration for this project
* [Font Awesome](https://fontawesome.com), [Icons8](https://icons8.com) for icons
* [Best-README-Template](https://github.com/othneildrew/Best-README-Template) for this README's structure

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- MARKDOWN LINKS & IMAGES -->
[contributors-shield]: https://img.shields.io/github/contributors/aangwang7/study-website.svg?style=for-the-badge
[contributors-url]: https://github.com/aangwang7/study-website/graphs/contributors
[forks-shield]: https://img.shields.io/github/forks/aangwang7/study-website.svg?style=for-the-badge
[forks-url]: https://github.com/aangwang7/study-website/network/members
[stars-shield]: https://img.shields.io/github/stars/aangwang7/study-website.svg?style=for-the-badge
[stars-url]: https://github.com/aangwang7/study-website/stargazers
[issues-shield]: https://img.shields.io/github/issues/aangwang7/study-website.svg?style=for-the-badge
[issues-url]: https://github.com/aangwang7/study-website/issues
[license-shield]: https://img.shields.io/github/license/aangwang7/study-website.svg?style=for-the-badge
[license-url]: https://github.com/aangwang7/study-website/blob/main/LICENSE.txt
[HTML5]: https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white
[HTML5-url]: https://developer.mozilla.org/en-US/docs/Web/HTML
[CSS3]: https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white
[CSS3-url]: https://developer.mozilla.org/en-US/docs/Web/CSS
[JavaScript]: https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black
[JavaScript-url]: https://developer.mozilla.org/en-US/docs/Web/JavaScript