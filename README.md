# Auto Hub

Separate Auto Hub Used Car website project. This repository is not connected to Aditya Jewellers.

## Implemented
- Responsive public homepage in `index.html`.
- Separate Firebase web app configuration in `firebase-config.js`.
- Sell Your Car enquiry form writes validated enquiry data to Firestore collection `sell_requests`.
- Public homepage reads only published cars from Firestore collection `cars`.
- Admin dashboard in `admin.html`: administrator sign-in, private sell enquiry list, and publish-car form.
- Initial Firestore security rules in `firestore.rules` and Firebase CLI config in `firebase.json`.

## Firebase project
- Project ID: `auto-hub-f53c6`
- Firebase Auth and Cloud Firestore must be enabled in the Firebase Console.
- The administrator must already exist in Firebase Authentication and match the authorised admin UID configured in `admin.html` and `firestore.rules`.

## Deploy Firestore rules
The rules file is committed to GitHub but is not automatically deployed by GitHub Pages. In Firebase Console open **Firestore Database → Rules**, replace the editor contents with `firestore.rules`, then click **Publish**. Alternatively deploy with Firebase CLI after setting up a secure deployment identity.

## Current data collections
- `cars`: admin-published car listings; public read only when status is `published`.
- `sell_requests`: public validated submissions; admin-only read/update/delete.
- `users`: customer profile rules scaffold.
- `ocb_bookings`: authenticated customer booking rules scaffold.
- `bids`: authenticated customer bid rules scaffold.

## Business rules captured
- Auto Hub supports own inventory and dealer cars across India; admin approval is required before publication.
- Only admin creates/publishes public car listings.
- Visitors can browse, view car details, use WhatsApp enquiry, and submit Sell Your Car enquiries without login.
- Login is required for bidding, OCB booking, and full payment.
- Sell-car enquiries are private and require admin review; submitting one does not publish a car.
- Minimum bid increase: ₹2,000 up to ₹1,00,000; above ₹1,00,000 minimum increase is ₹3,000. A customer may bid any higher amount.

## Not yet implemented
- Customer registration/login flow (exact chosen credential method needs to be applied).
- Live auction engine, bid validation and real-time bid display.
- OCB booking workflow and payment-provider integration.
- Firebase Storage photo upload and admin photo management.
- Production testing and deployment of Firestore rules.
