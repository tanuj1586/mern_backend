

## Project setup

```bash
$ npm install
```

## Compile and run the project

```bash

# watch mode
$ npm run start:dev

## How to Generate a Gmail App Password (for Sending Emails)


Open your Google Account Security settings

Visit:

https://myaccount.google.com/security


Enable 2‑Step Verification

Scroll to “How you sign in to Google” and enable 2‑Step Verification.
This is required before App Passwords will appear. 
help.meetalfred.com

Go to “App Passwords”

Once 2‑Step Verification is active, you’ll see an App Passwords option.

Create a new App Password

Under “Select app,” choose Mail

Under “Select device,” choose Other (Custom name)
(e.g., enter NestJS Mail)

Click Generate

Google will display a 16‑character password (with spaces)

Copy it — this is your SMTP password
(You won’t see it again once you dismiss the dialog) 
help.meetalfred.com

Use this App Password in your NestJS project

In your .env file, use the App Password as the SMTP password:

## 🧾 Environment Variables
EMAIL_USER= your.email@gmail.com
EMAIL_PASS=your_app_password_here
JWT_SECRET=KEEP_ANY_JWT_SECRET_FOR_TESTING
JWT_EXPIRE_IN=1h
REDIRECT_URL=YOUR_FRONTEND_URL
STRIPE_SECRET=ADD_STRIPE_SECRET
MONGO_URL=ADD_MONGO_URL_HERE
# Application port (backend)
APPLICATION_PORT=3002