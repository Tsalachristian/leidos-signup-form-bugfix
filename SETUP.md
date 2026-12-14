# React Javascript project

## Purpose

This repository exists for use by those completing the Leidos Australia Software Engineering Virtual Experience. It has been created so that those completing the experience can perform work that would be typical both in the industry and specifically at Ledios Australia.

All code contained within this repository has been hand crafted to appear as it does, including defects. As such, please feel empowered to fix whatever issues you see, so long as they are in scope of the task that you are completing.

## Prerequisites

[React](https://reactjs.org/) is a leading framework for JavaScript web development, providing a structured and well-tested medium to create interactive applications that function identically cross-browser. It is built upon [Node.js](https://nodejs.org/en/about/), and so requires it to be installed in the system. As such, the only dependency you need in order to build React applications is to have Node.js installed on your system.

### NodeJS

To install NodeJS on Windows, you can download the correct version (12.20.1) for [64 bit](https://nodejs.org/dist/latest-v12.x/node-v12.20.1-x64.msi) and [32 bit](https://nodejs.org/dist/latest-v12.x/node-v12.20.1-x86.msi) operating systems, then follow the prompts for installation. Beware that almost all of the documentation and command line references online are written exclusively for Linux, and as such it may be difficult to use the direct windows variant.

To install NodeJS on Ubuntu, you can follow these [steps](https://tecadmin.net/how-to-install-nvm-on-ubuntu-20-04/) to install NVM and then install the correct version (12.20.1).

To install NodeJS using Windows Subsystem for Linux 2, you can follow these [steps](https://docs.microsoft.com/en-us/windows/nodejs/setup-on-wsl2).

There are guides available online on how to set up Node.js using NVM for other operating systems or older Ubuntu versions, but due to the number of variants the steps are not present in this readme.

### IDEs

You can use whatever IDE you desire when working on this repository. At Leidos we mainly use JetBrains, but you are also allowed to use other IDEs. As [JetBrains](https://www.jetbrains.com/) is license-based we will be using [VSCode](https://code.visualstudio.com/) for the purposes of this virtual experience.

### Optionals

We recommend installing [Git](https://git-scm.com/downloads) for desktop, as it includes some nice features such as Git Bash, which can be integrated into VSCode to provide a linux-like command prompt with access to a subset of common linux commands. It can be used to execute your npm scripts if desired, which is the main use case for this repository. As a software engineer, you will likely need to interact with the linux command line at some point, so it would be prudent to do so early.

## Architecture

As this virtual experience should give you a realistic idea of what you will be working on, a full React project has been created using [Create React App](https://create-react-app.dev/) on Node v12.20.1 following the steps detailed by [ReactJS](https://reactjs.org/docs/create-a-new-react-app.html), with linting rules and tests included.

There are a number of testing frameworks that can be used when testing React Node.js applications, with [Jest](https://jestjs.io/), [Mocha](https://mochajs.org/), [Enzyme](https://enzymejs.github.io/enzyme/), and [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/) being the most popular. Jest is the basic framework included to test Node.js, with Mocha as an alternative, and the other options acting as extensions that allow for better testing of the React layer that sits on top.
We will be using Jest for our testing, coupled with React Testing Library since it is easy to read and follow.

In order to lint our repository, we will be using [ESLint](https://eslint.org/). Linting is the process of discovering (and automatically fixing, where possible) areas of your codebase which conflict with a set of rules/conventions that have been defined. Most linters have default customisation options, which can be extended as the team sees fit. This repository's linting rules have been set up specifically to allow some issues to persist, but in reality most of these issues would not exist if it were set up correctly. You are allowed to add new linting rules, if you see that it matches the code style of the repository but is missing. Remember, intuition and curiosity are great qualities in a Software Engineer.

### Project structure

The repository has been structured in a way that allows us to see what is our own code and what is not. As an example, we didn't write anything outside of `src/main` or `src/test`, so we know that it's dangerous to be moving them around since they're probably (and are) referenced by dependencies directly.

Every React component created has a corresponding test file to execute tests against it. The directory structure for tests and real code is mirrored to ensure ease of test existence confirmation.

## Running and Testing

Node.js provides a number of inbuilt commands that will execute code within the repository in order to install dependencies, start up a local web server, build a plain javascript version, run tests, or lint your code.

These commands should be executed from the command line. If you have followed the installation steps for Windows, you should have VSCode installed, which has plugins available to make this easy and provide a GUI representation. If you have followed the installation steps for Linux, a command line is already available for you to execute your commands upon; if you prefer a GUI then you can also [install VSCode](https://code.visualstudio.com/docs/setup/linux).

They are as follows:

### `npm install`

Installs the dependencies listed within the `package.json` file, which are required in order for the application to function. You should execute this command whenever external changes are made to the source code (i.e. updating your branch from your remote repository) or when you have never run it before.

It is very common for Node.js applications to have a large number of dependencies required, which will often lead to a large cache size (100MB+). Remember not to include these cached files in source control, or whenever you send the repository to someone.

### `npm start`

Starts the web server, providing text output in the console describing how to access it from a browser, usually located at `localhost:3000`.

The page will reload if you make edits.
You will also see any lint errors in the console.

### `npm test`

Executes tests on the repository, in an interactive manner. Output is displayed upon success and failure in an easy to read fashion.

See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds a deployable version of the server, which could be hosted online if desired. This will not be required for the purposes of this experience.

### `npm run lint`

Executes linting on the repository. Output is displayed in a manner indicating problem areas that should be fixed.

### `npm run eject`

You shouldn't be using this during this experience, but some explanation of functionality (written by React) is below:

**Note: this is a one-way operation. Once you `eject`, you can’t go back!**

If you aren’t satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you’re on your own.

You don’t have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn’t feel obligated to use this feature. However we understand that this tool wouldn’t be useful if you couldn’t customize it when you are ready for it.

## Debugging

It may be useful to debug your application, in order to pinpoint the location of errors or issues in an interactive manner. VSCode provides a method to debug within it's GUI, which can be set up by following [this guide](https://www.andreasreiterer.at/set-up-vscode-debugger-react/).

For convenience, the `launch.json` file has been included in this repository, so you should be able to execute debugging (if you are using VSCode and the Node.JS extension pack) by opening the repository root as a folder, and selecting the debug icon for `start` under the `NPM SCRIPTS` heading.
