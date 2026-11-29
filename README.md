<div align="center">

# OBLIQUE

### Contemporary Streetwear Store

A modern streetwear e-commerce experience inspired by contemporary urban fashion and Gen Z trends.

**[🌐 Live Demo](https://oblique-street-wear.netlify.app/)** · **[Source Code](https://github.com/Tayssir304/oblique-streetwear-store)**

![React](https://img.shields.io/badge/React-20232A?style=flat&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat&logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat&logo=vite&logoColor=white)
![PHP](https://img.shields.io/badge/PHP-777BB4?style=flat&logo=php&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=flat&logo=mysql&logoColor=white)

</div>

---

## Table of Contents

- [Overview](#overview)
- [Live Demo](#live-demo)
- [Screenshots](#screenshots)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Database Setup](#database-setup)
- [Deployment](#deployment)
- [Known Limitations](#known-limitations)
- [Project Goal](#project-goal)
- [Status](#status)
- [Authors](#authors)

---

## Overview

**OBLIQUE** is a clothing-focused e-commerce platform built around a modern dropshipping store concept. It showcases contemporary streetwear collections, including oversized hoodies, baggy denim, cargo pants, graphic tees and accessories.

The platform combines an interactive shopping experience with a modern editorial design.

## Live Demo

The storefront is deployed on Netlify: **[oblique-street-wear.netlify.app](https://oblique-street-wear.netlify.app/)**

> The live demo is a frontend preview. Checkout needs the PHP API and MySQL database, which run locally only (see [Deployment](#deployment)).

## Screenshots

**Hero: Interactive 3D product carousel**

![OBLIQUE hero with 3D carousel](C:\Users\MSI\Pictures\Screenshots\clothes1)

**Drop 04 full collection: search, sorting and category filters**

![OBLIQUE full collection](docs/screenshots/collection.png)

**Product cards: color options and Add to Bag**

![OBLIQUE product cards](docs/screenshots/product-cards.png)

## Features

- Interactive 3D product carousel (drag, swipe or click to inspect a piece)
- Full collection page ("Drop 04") with live search and sorting
- Category filters: Hoodies & Sweats, Pants & Denim, Tees & Outerwear, Footwear & Gear
- Product details and descriptions
- Size and color selection
- Shopping bag with live item counter
- Checkout and order submission
- PHP API integration
- MySQL database for products and orders
- Responsive interface

## Tech Stack

| Layer    | Technologies                                  |
| -------- | --------------------------------------------- |
| Frontend | React, TypeScript, Tailwind CSS, Vite, Motion |
| Backend  | PHP, PDO                                      |
| Database | MySQL                                         |

## Project Structure

```text
oblique-streetwear-store/
├── src/
│   ├── components/   # Reusable UI components
│   └── data/         # Product data and API integration
├── api/              # Backend endpoints
├── database/         # Database schema
├── public/           # Public assets
└── netlify.toml      # Netlify security response headers
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- PHP 8+ (XAMPP recommended on Windows)
- MySQL / MariaDB

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/Tayssir304/oblique-streetwear-store.git
   cd oblique-streetwear-store
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Build for production:

   ```bash
   npm run build
   ```

## Database Setup

1. Create a MySQL database named `oblique_store`.
2. Import `database/schema.sql`.
3. Create an application user in phpMyAdmin's SQL tab. Replace the placeholder with a unique, strong password:

   ```sql
   CREATE USER 'oblique_app'@'127.0.0.1' IDENTIFIED BY 'replace-with-a-strong-password';
   GRANT SELECT, INSERT ON oblique_store.* TO 'oblique_app'@'127.0.0.1';
   ```

4. In PowerShell, set the database credentials in your Windows user environment:

   ```powershell
   [Environment]::SetEnvironmentVariable('OBLIQUE_DB_USER', 'oblique_app', 'User')
   [Environment]::SetEnvironmentVariable('OBLIQUE_DB_PASSWORD', 'replace-with-a-strong-password', 'User')
   $env:OBLIQUE_DB_USER = 'oblique_app'
   $env:OBLIQUE_DB_PASSWORD = 'replace-with-a-strong-password'
   ```

5. Start the PHP API from the project root:

   ```powershell
   C:\xampp\php\php.exe -S 127.0.0.1:8000 -t .
   ```

6. In a separate terminal, start the storefront with `npm run dev` and open the URL printed by Vite.

The API requires `OBLIQUE_DB_USER` and `OBLIQUE_DB_PASSWORD`. **Never commit database credentials.**

To verify the connection, open [http://127.0.0.1:8000/api/health.php](http://127.0.0.1:8000/api/health.php).

## Deployment

The PHP API and XAMPP database are intended for **local development only**. Vercel cannot reach a MySQL server running on your computer, so online checkout requires a hosted API and database. Do not expose XAMPP directly to the internet.

Netlify security response headers are configured in `netlify.toml` and apply to deployed responses.

## Known Limitations

- Checkout records orders in MySQL but does **not** process payments or send emails.
- Online checkout requires a separately hosted API and database.

## Project Goal

To create a modern online clothing store experience focused on contemporary streetwear, interactive product presentation and a simplified shopping journey.

## Status

🚧 In active development.

## Authors

OBLIQUE was conceived and is built by:

- **Tayssir** — [@Tayssir304](https://github.com/Tayssir304)
- **Mohanned Bouabid** — [@mohannedbouabid-05](https://github.com/mohannedbouabid-05)
