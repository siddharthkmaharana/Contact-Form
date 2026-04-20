# Contact Form with JavaScript Validation

## File Structure

```
contact-form/
├── index.html          ← Main HTML page (open this in Chrome)
├── css/
│   └── style.css       ← All styling (dark theme, animations, states)
└── js/
    └── validate.js     ← All validation logic (well-commented)
```

## How to Run

1. Open the `contact-form/` folder in **VS Code**.
2. Right-click `index.html` → **"Open with Live Server"**
   *(or just double-click `index.html` to open in Chrome directly)*
3. That's it — no build step needed.

## Features Implemented

| Feature | Location |
|---|---|
| HTML form (Name, Email, Message, Submit) | `index.html` |
| CSS styling with valid/error/focus states | `css/style.css` |
| Non-empty field validation | `js/validate.js` → `validateName/Email/Message()` |
| Regex email validation | `js/validate.js` → `EMAIL_REGEX` |
| Error messages shown below each field | `js/validate.js` → `setError()` |
| Prevents submission when invalid | `js/validate.js` → `form.addEventListener('submit')` |
| Success banner on valid submission | `js/validate.js` → `successBanner.classList.add('visible')` |
| Real-time feedback (clears errors on fix) | `js/validate.js` → `input` event listeners |
| Character counter for message (max 500) | `js/validate.js` → `updateCharCount()` |
| Form reset / Clear button | `js/validate.js` → `resetFormFields()` |
| Accessibility (aria labels, role="alert") | `index.html` |

## Edge Cases Tested

- Empty submission (all fields blank)
- Invalid emails: `user@`, `@domain.com`, `nodomain`, `user@.com`
- Valid emails: `user@example.com`, `user.name+tag@mail.co.uk`
- Name with only spaces → treated as empty
- Message under 10 characters
- Message over 500 characters
- Paste into email field (re-validates after paste)
- Special characters in name field

## Interview Questions — Quick Answers

1. **How to validate form inputs in JS?** — Access `.value`, check with conditions/regex, show error text.
2. **What is `event.preventDefault()`?** — Stops the browser's default action (here: stops HTTP POST).
3. **How to check email with regex?** — `EMAIL_REGEX.test(value)` — see `js/validate.js`.
4. **Client-side vs server-side validation?** — Client = fast UX, can be bypassed. Server = authoritative, must-have.
5. **How to show errors dynamically?** — Set `element.textContent` and toggle CSS classes.
6. **What is form submission?** — Browser collects field data and sends an HTTP request to the server.
7. **How to improve form accessibility?** — Use `<label>`, `aria-describedby`, `role="alert"`, logical tab order.
8. **How to handle form reset?** — Listen to `reset` event or call `.value = ''` + clear custom state.
9. **Common security issues with forms?** — XSS (sanitize output), CSRF tokens, SQL injection (server-side).
10. **HTML5 built-in vs JS validation?** — HTML5 (`required`, `type="email"`) is easy but not customizable. JS gives full control.
