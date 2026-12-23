# PennyPath – Income & Expense Tracker

A responsive browser-based income and expense tracker built with **HTML5, CSS3 and vanilla JavaScript (ES6+)**. No React, frameworks, build tools or package installation are required.

## How to run

1. Extract the ZIP file.
2. Open the `Income_Expense_Tracker_Vanilla` folder.
3. Double-click `index.html` to open it in Chrome, Edge or Firefox.
4. Add an income or expense using the form.

You can also open the folder in VS Code and use the Live Server extension.

## Features

### Core requirements
- Add transactions with description, amount, type, category and date.
- Summary cards for total income, total expenses and balance.
- Income and expense transactions have distinct green/red styling.
- Delete transactions and update totals immediately.
- Form validation for required fields and positive amounts.
- Friendly empty state when there are no transactions.
- Responsive layout for desktop, tablet and mobile.
- Semantic HTML sections and labels for all form controls.

### Additional features
- Edit an existing transaction.
- Search transactions by description or category.
- Filter by income/expense and sort by date.
- Save transactions in browser localStorage.
- Dark/light theme toggle.
- Category-wise expense summary.
- Export transactions as a CSV file.

## Project structure

```text
Income_Expense_Tracker_Vanilla/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Technologies and concepts used

- HTML5 semantic elements: `header`, `main`, `section`, `form`, `footer`.
- CSS Grid, Flexbox, media queries, hover and focus states.
- JavaScript ES6+: `const`, `let`, arrow functions, template literals,
  destructuring, `map`, `filter`, `reduce`, `sort` and event listeners.
- DOM manipulation, form validation, `localStorage`, Blob and CSV export.

## Data storage

Transactions are stored in the browser's localStorage under the key
`pennypath-transactions`. Data is local to the browser and is not uploaded
to a server. Clearing browser site data may remove saved transactions.

## AI assistance note

AI assistance was used to help plan the feature structure, generate an initial
code draft and review/debug the implementation. The project uses only HTML,
CSS and vanilla JavaScript. The student should read, run and understand the
code and be prepared to explain the functions during the viva.

## Git and GitHub submission

Example Git commands:

```bash
git init
git add .
git commit -m "Create income and expense tracker"
git add .
git commit -m "Add transaction validation and local storage"
git add .
git commit -m "Add filters, category summary and CSV export"
```

Create a GitHub repository and push the project to it. For deployment, enable
GitHub Pages from the repository settings and select the branch containing
`index.html`.

## Suggested testing checklist

- Try submitting the form with all fields empty.
- Try entering zero or a negative amount.
- Add an income and an expense and verify all three summary values.
- Edit a transaction and confirm the totals change.
- Delete a transaction and confirm the totals change.
- Refresh the browser and check that transactions remain.
- Search and filter the transaction list.
- Switch between light and dark mode.
- Export a CSV and open it in a spreadsheet application.
- Resize the browser to check mobile, tablet and desktop layouts.
