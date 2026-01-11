# Slot Machine Frontend - Installation Guide

## Prerequisites

Before installing this project, ensure you have the following installed on your system:

### Required Software

- **Node.js**: Version 18.x or higher
- **npm**: Version 9.x or higher 

## Installation Steps

### 1. Clone the Repository

```bash
git clone git@github.com:PatrickConcepcion/slot-machine-frontend.git
cd slot-machine-frontend
```
### 2. Install Dependencies

Run the following command to install all required packages:

```bash
npm install
```

This will install:
- **Vue 3** (v3.5.24) - Frontend framework
- **Vite** (v7.2.4) - Build tool and dev server
- **Tailwind CSS v4** (v4.1.18) - Utility-first CSS framework
- **Axios** (v1.13.2) - HTTP client
- **FontAwesome** - Icon library
- **TypeScript** (v5.7.2) - Type checking support

## Running the Application

After installation, you can start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or another port if 5173 is in use).

---

## Developer notes

This frontend is designed only for debugging and not for the purpose of actual production. This is the reason why the counts, bet per line and other factors are being shown to the display in comprehensive detail.
