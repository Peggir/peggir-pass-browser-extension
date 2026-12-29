<p align="center">
  <img src="public/icons/peggir-pass-icon.svg" width="96" height="96" alt="Peggir Pass logo">
</p>

<h1 align="center">Peggir Pass</h1>

<p align="center">
  <strong>The local password manager for test accounts.</strong><br>
  A free and open-source Chrome extension for developers and testers. Save test credentials per project and autofill login forms on localhost, staging and other test environments.
</p>

<p align="center">
  <a href="https://pass.peggir.com">Website</a> ·
  <a href="https://pass.peggir.com/storybook">Live demo</a> ·
  <a href="https://github.com/Peggir/peggir-pass-browser-extension/releases">Releases</a> ·
  <a href="https://github.com/Peggir/peggir-pass-browser-extension/issues">Report a problem</a>
</p>

![Peggir Pass, the password manager for your dev environments, with test accounts sorted by project](docs/images/overview.png)

> [!WARNING]
> **Do not use Peggir Pass for real passwords.** Everything is stored as plain text, without encryption. Only save test
> accounts, and use a regular password manager for personal and production passwords.

## Contents

- [About](#about)
- [Features](#features)
- [Detection rules](#detection-rules)
- [Installation](#installation)
- [Usage](#usage)
- [Privacy and permissions](#privacy-and-permissions)
- [Development](#development)
- [FAQ](#faq)
- [Contributing](#contributing)
- [License](#license)

## About

If you build websites, you probably have several projects that all run on `localhost:3000`. Regular password managers
look at the address of a page, so they mix up the logins of all those projects.

Peggir Pass can also recognize a project by its **page title**. Open your webshop on localhost and you see the test
users of your webshop. Open another project on the same port and you see those logins instead. Read more
about [detection rules](#detection-rules).

It is made for:

- **Web developers** who switch between local projects and user roles
- **QA engineers and testers** who log in with many different test users
- **Teams** that want to share a set of test accounts for a development, staging or acceptance environment

Learn more on [pass.peggir.com](https://pass.peggir.com), or try the interface in your browser with
the [live demo in Storybook](https://pass.peggir.com/storybook). The demo uses sample data, so you don't need to install
anything.

## Features

- **Projects:** group test logins by project, each with its own icon
- **[Detection rules](#detection-rules):** recognize a project by its page title or URL, even if all your projects share
  `localhost:3000`
- **Autofill in the page:** pick a test account from a button inside the login form
- **Autofill from the popup:** fill in the login form of the current tab with one click
- **Search:** find a login by its name or username
- **Password generator:** choose the length and the types of characters
- **Notes:** save extra details with a test account, such as its role
- **Import and export:** back up your test accounts or share them as a JSON file
- **Light and dark mode**
- **No account and no tracking:** your data stays in your browser

## Detection rules

Detection rules are what makes Peggir Pass different from other password managers. They tell Peggir Pass which project
you are looking at, so that you only see the test accounts you need.

### The problem with localhost

A regular password manager links a login to a website address. That works well on the internet, where every website has
its own domain. It does not work well during development:

- **Every project has the same address.** Your webshop, your client's portal and your side project all run on
  `localhost:3000`. A regular password manager sees one website and shows the logins of all of them.
- **Ports change.** If port 3000 is taken, your project starts on 3001, and some password managers then treat it as a
  different website.
- **One project has many addresses.** The same test accounts may be needed on localhost, a staging server and a new
  preview URL for every pull request.
- **You need many logins per project.** Testing as an admin, editor and customer quickly fills your password manager
  with accounts that have nothing to do with your own.

### How detection rules solve this

Peggir Pass looks at the **page title** as well as the URL. Two projects can share `localhost:3000`, but they rarely
share a title:

![Two projects on localhost:3000, each with its own test logins](docs/images/localhost.png)

| Open page                           | Page title             | Logins you see                                        |
|-------------------------------------|------------------------|-------------------------------------------------------|
| `http://localhost:3000/login`       | Log in - My Webshop    | My Webshop                                            |
| `http://localhost:3000/login`       | Log in - Client Portal | Client Portal                                         |
| `http://localhost:3001/login`       | Log in - My Webshop    | My Webshop                                            |
| `https://staging.example.com/login` | Log in                 | Any project with a URL rule for `staging.example.com` |

You set this up once per project. After that, you can stop one project, start another on the same port, and the right
test accounts are there. No searching, and no more logging in to the wrong project with the wrong user.

### The three types of rules

![Detection rules link localhost and staging sites to one project, by page title, URL or regex](docs/images/detection-rules.png)

| Rule               | Use it for                                                                                             | Example               |
|--------------------|--------------------------------------------------------------------------------------------------------|-----------------------|
| **Title contains** | Projects on localhost. This is the best choice for most projects.                                      | `My Webshop`          |
| **Title matches**  | Titles that need a more precise check, using a JavaScript regex                                        | `^Admin.*Webshop$`    |
| **URL contains**   | Online development, test, acceptance, staging and preview environments, or a project with its own port | `staging.example.com` |

Good to know:

- A project matches when **at least one** of its rules matches. You can combine a title rule for localhost with URL
  rules for your online environments.
- Upper and lower case are treated the same.
- If a page matches several projects, you see the logins of all of them, grouped by project.
- Rules update when the title of the page changes, so they also work in single-page applications.

## Installation

Peggir Pass requires Chrome 127 or newer.

### Chrome Web Store

Coming soon.

### Manual installation

1. Download the latest zip file from
   the [releases page](https://github.com/Peggir/peggir-pass-browser-extension/releases).
2. Unzip it into a folder that you want to keep. Chrome loads the extension from that folder.
3. Open `chrome://extensions`.
4. Turn on **Developer mode** in the top right corner.
5. Click **Load unpacked** and select the unzipped folder.
6. Optional: click the puzzle icon in the toolbar and pin Peggir Pass.

Reload any tabs that were already open, so that Peggir Pass can work on those pages.

## Usage

### 1. Create a project

Open Peggir Pass from the Chrome toolbar and click **Create project**. Give it a name, choose an SVG icon if you like,
and add one or more detection rules.

For a project on localhost, a "Title contains" rule with the name of your project is usually enough.
See [Detection rules](#detection-rules) for all options and examples.

### 2. Add test accounts

Click **New item**, select a project, and enter a name, username and password. For example, add one item for each user
role, such as "Admin", "Editor" and "Customer".

### 3. Log in

Open the login page of your project. There are two ways to fill in the form:

- **In the page:** click the Peggir Pass button inside the username or password field and select a login.
- **From the popup:** open Peggir Pass, select an item and click **Autofill**.

Peggir Pass only fills in the fields. You submit the form yourself.

![Autofill button in a login form on localhost with a list of test accounts](docs/images/autofill.png)

### Import and export

Open the options menu in the top right corner of the popup:

- **Export** saves all your projects and logins as a JSON file.
- **Import** adds the projects and logins from such a file. It never changes or removes what you already have, and skips
  items that are exactly the same.

The exported file contains your passwords as plain text, so be careful where you store or share it.

## Privacy and permissions

Peggir Pass does not collect any data. It has no server, no account, no analytics and no ads. Your projects and logins
are saved in the local storage that Chrome gives to the extension, and are not synced to your other devices.

| Permission             | Why it is needed                                                       |
|------------------------|------------------------------------------------------------------------|
| Storage                | To save your projects and logins in your browser                       |
| Access to all websites | To recognize your projects by title or URL, and to fill in login forms |

Read the full [privacy statement](https://pass.peggir.com/privacy-statement)
and [terms and conditions](https://pass.peggir.com/terms-and-conditions).

## Development

Peggir Pass is built with React, TypeScript, Vite, Tailwind CSS and shadcn/ui.

### Requirements

- [Node.js](https://nodejs.org) 22.22 or newer
- Chrome 127 or newer
- The `zip` command, which is included with macOS and most Linux distributions

### Clone and build

```bash
git clone https://github.com/Peggir/peggir-pass-browser-extension.git
cd peggir-pass-browser-extension
npm install
npm run build
```

This creates the extension in `dist/`, and a zip file of it in `release/`.

### Add your build to Chrome

1. Open `chrome://extensions` and turn on **Developer mode**.
2. Click **Load unpacked** and select the `dist` folder.

After each new build, click the reload button of Peggir Pass on `chrome://extensions`. Also reload the page you are
testing on.

### Storybook

With [Storybook](https://storybook.js.org) you can view and develop the interface without building and reloading the
extension. The published version is available at [pass.peggir.com/storybook](https://pass.peggir.com/storybook).

To run it on your own computer:

```bash
npm run storybook
```

Open [localhost:6006](http://localhost:6006). There are stories for the full popup, with and without sample data, and
for the autofill button on a demo login page. Chrome's extension functions are simulated there, so always test the final
result in Chrome too.

### Scripts

| Command                   | What it does                                                    |
|---------------------------|-----------------------------------------------------------------|
| `npm run build`           | Checks the types, builds the extension and creates the zip file |
| `npm run storybook`       | Starts Storybook on port 6006                                   |
| `npm run build-storybook` | Builds a static version of Storybook                            |
| `npm run typecheck`       | Checks the TypeScript types                                     |
| `npm run lint`            | Checks the code with ESLint                                     |

### Project structure

```
.storybook/         Storybook setup, with a simulated version of Chrome's extension functions
public/             Manifest and icons
scripts/            Build scripts
src/
  background.ts     Opens the popup on a specific item
  content.ts        Runs on web pages: autofill and the button in login forms
  main.tsx          Start of the popup
  components/       React components
  data/             Data types and validation
  lib/              Shared logic, such as project detection, storage and autofill
  locales/          Interface texts
  stories/          Storybook stories and sample data
```

## FAQ

**Is Peggir Pass safe for my real passwords?**
No. Passwords are stored as plain text. It is only meant for test accounts and dummy data.

**Can I use it for several projects on the same localhost port?**
Yes, that is what it is made for. Give each project a [detection rule](#detection-rules) for its page title.

**Does it work on staging and other online test environments?**
Yes. Add a "URL contains" rule with a part of the address, such as `staging.example.com`.

**Why don't I see the button in my login form?**
Check that the page title or URL matches a rule of your project, and that the project has at least one login. If you
just installed or updated Peggir Pass, reload the page. Login forms inside an iframe are not supported yet.

**What happens to my data if I remove the extension?**
Chrome then deletes your projects and logins too. Export them first if you want to keep them.

**Does it work in other browsers?**
Peggir Pass is made for Chrome. Other browsers are not officially supported yet.

## Contributing

Found a bug or have an idea? [Open an issue](https://github.com/Peggir/peggir-pass-browser-extension/issues). Never
include real passwords or other private data in an issue or screenshot.

Pull requests are welcome. For larger changes, please open an issue first. Run `npm run lint` and `npm run build` before
you submit your changes.

## License

Copyright © 2027 [Peggir](https://peggir.com).

Peggir Pass is available under the [Apache License 2.0](LICENSE). See [NOTICE](NOTICE) for the copyright notice. The
names "Peggir" and "Peggir Pass" and their logos are not covered by that license, see
the [trademark policy](TRADEMARKS.md).

---

<p align="center">
  <a href="https://pass.peggir.com">pass.peggir.com</a> · Developed by <a href="https://peggir.com">Peggir</a>
</p>
