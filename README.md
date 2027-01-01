# Auto Hub

Separate Auto Hub Used Car website project. Not connected to Aditya Jewellers.

## Implemented
- Responsive public homepage.
- Firebase Authentication and Cloud Firestore integration.
- Admin dashboard with sell enquiries and car publishing.
- Car listing fields: brand, model, year, price, kilometres, city, registration state, ownership, body type, fuel, transmission, colour, insurance and description.
- Car photos are added as up to 10 external HTTPS image URLs (one per line). Firebase Storage is not required.
- Public published-car cards show listing details, first photo and WhatsApp enquiry.
- Search filters for brand/model, body type and budget.

## Firebase project
- Project ID: `auto-hub-f53c6`
- Admin UID in rules: `GH45klnm5ddK3fg4ljrkfGdKt9O2`
- Firebase Authentication Email/Password and Cloud Firestore must be enabled.
- Firebase Storage is not used by the current car listing form.

## Security
- Firestore rules are in `firestore.rules`.
- `storage.rules` is retained only as an unused optional future reference; it does not need to be deployed for URL-based photos.

## Current collections
- `cars`: admin-published listings.
- `sell_requests`: private sell-car enquiries, admin-only reads.
- `users`, `ocb_bookings`, `bids`: initial rule scaffolds for upcoming workflows.

## Business rules
- Admin approval is required before a car appears publicly.
- Sell-car form submissions are enquiries, not automatic listings.
- Visitors can browse and send WhatsApp enquiries without login.
- Login required for future bidding, OCB booking and full payment.
- Minimum bid increment: ₹2,000 up to ₹1,00,000; above ₹1,00,000 minimum increment ₹3,000.

## Not yet implemented
- Customer registration/login and customer dashboard.
- Live auction and server-enforced bidding logic.
- OCB booking and payment-provider integration.
- Production testing and full operational deployment.
