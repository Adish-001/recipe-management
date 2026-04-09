# Savor - Recipe Management Prototype (Client)

This is a modern, high-fidelity Vanilla JS client interface developed for the CET252 prototype assessment. It consumes the local Recipe management API.

## Design
* Built without robust external CSS frameworks (like Tailwind/Bootstrap) to demonstrate mastery of modern CSS grid, flexbox, variables, and glassmorphism design traits.
* Features a fully responsive interface.
* Implements a dark mode premium aesthetic.
* Dynamic DOM manipulation entirely via Vanilla JS (`app.js`).

## Prerequisites
* **Node.js 20.10.0+**
* Ensure the **API** is currently running on `localhost:3000` (see instructions in the `api` folder).

## Getting Started

1. Set your terminal inside the `client` folder.
2. Install dependencies (for hosting and testing):
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm start
   ```
   *The client application will automatically start serving on port **8080**.*
4. Open your browser to: [http://localhost:8080](http://localhost:8080)

## Running E2E Tests (TestCafe)

To verify functionality via the automated test suite:

1. Ensure the API is still running on `:3000`.
2. Ensure the Client is still running on `:8080` in a separate terminal.
3. Open a third terminal inside the `client` directory and execute:
   ```bash
   npm test
   ```
This will launch a TestCafe instance in Chrome, validating DOM elements, UI interactions (like modals), and verifying the successful population of data from the API endpoint.
