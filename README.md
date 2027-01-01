# Auto Hub

Separate Auto Hub Used Car website project. Not connected to Aditya Jewellers.

## Implemented
- Responsive public homepage.
- Firebase Auth and Firestore integration.
- Admin dashboard with sell enquiries and car publishing.
- Expanded car listing fields: brand, model, year, price, kilometres, city, registration state, ownership, body type, fuel, transmission, colour, insurance and description.
- Multi-photo car upload UI (up to 10 images, 5 MB each) using Firebase Storage.
- Public published-car cards show listing details and WhatsApp enquiry.
- Search filters for brand/model, body type and budget.
- Firestore rules and Storage rules source files.

## Firebase project
- Project ID: `auto-hub-f53c6`
- Admin UID in rules: `GH45klnm5ddK3fg4ljrkfGdKt9O2`
- Enable Firebase Authentication Email/Password.
- Enable Firebase Storage in Firebase Console before uploading car photos.

## Deploy rules
- Firestore rules are deployed separately in Firebase Console.
- Storage rules are in `storage.rules`. Open Firebase Console → Storage → Rules, paste the file contents and Publish. Storage must first be enabled.
- `firebase.json` contains both Firestore and Storage rules paths for Firebase CLI deployment.

## Current collections
- `cars`: admin-published listings.
- `sell_requests`: private sell-car enquiries, admin-only reads.
- `users`, `ocb_bookings`, `bids`: initial rule scaffolds for upcoming workflows.

## Business rules
- Admin approval is required before a car appears publicly.
- Sell-car form submissions are enquiries, not automatic listings.
- Visitors can browse and send WhatsApp enquiries without login.
- Login required for future bidding, OCB booking and full payment workflows.
- Minimum bid increment: ₹2,000 up to ₹1,00,000; above ₹1,00,000 minimum increment ₹3,000.

## Not yet implemented
- Customer registration/login and customer dashboard.
- Live auction and server-enforced bidding logic.
- OCB booking and payment-provider integration.
- Production testing and full operational deployment.
