const {onCall,HttpsError}=require("firebase-functions/v2/https");
const {onSchedule}=require("firebase-functions/v2/scheduler");
const {initializeApp}=require("firebase-admin/app");
const {getFirestore,FieldValue,Timestamp}=require("firebase-admin/firestore");
initializeApp();
const db=getFirestore();
const ADMIN_UID="GH45klnm5ddK3fg4ljrkfGdKt9O2";
const MIN_INCREMENT=2000;

exports.placeBid=onCall({region:"asia-south1",maxInstances:30},async request=>{
 if(!request.auth) throw new HttpsError("unauthenticated","Please sign in before bidding.");
 const uid=request.auth.uid;
 if(uid===ADMIN_UID) throw new HttpsError("permission-denied","Admin accounts cannot bid.");
 const auctionId=String(request.data.auctionId||"");
 const amount=Number(request.data.amount);
 if(!auctionId||!Number.isSafeInteger(amount)||amount<=0) throw new HttpsError("invalid-argument","Enter a valid bid amount.");
 const auctionRef=db.collection("auctions").doc(auctionId);
 const userRef=db.collection("users").doc(uid);
 return db.runTransaction(async tx=>{
  const [auctionSnap,userSnap]=await Promise.all([tx.get(auctionRef),tx.get(userRef)]);
  if(!auctionSnap.exists) throw new HttpsError("not-found","Auction not found.");
  if(!userSnap.exists||userSnap.data().role!=="customer") throw new HttpsError("permission-denied","A customer account is required.");
  const a=auctionSnap.data(),now=Timestamp.now();
  if(a.status!=="live") throw new HttpsError("failed-precondition","This auction is not live.");
  if(!a.endAt||a.endAt.toMillis()<=now.toMillis()) throw new HttpsError("deadline-exceeded","Auction time has ended.");
  const current=Number(a.currentBid||a.startingBid||0);
  if(amount<current+MIN_INCREMENT) throw new HttpsError("failed-precondition","Your bid must be at least ₹2,000 above the current highest bid of ₹"+current+".");
  const bidRef=auctionRef.collection("bids").doc();
  const user=userSnap.data();
  tx.update(auctionRef,{currentBid:amount,highestBidderUid:uid,highestBidderName:String(user.name||"Customer"),bidCount:FieldValue.increment(1),updatedAt:FieldValue.serverTimestamp()});
  tx.set(bidRef,{customerUid:uid,customerName:String(user.name||"Customer"),amount,createdAt:FieldValue.serverTimestamp()});
  return {success:true,currentBid:amount};
 });
});

exports.closeExpiredAuctions=onSchedule({schedule:"every 1 minutes",timeZone:"Asia/Kolkata",region:"asia-south1",maxInstances:1},async()=>{
 const now=Timestamp.now();
 const expired=await db.collection("auctions").where("status","==","live").where("endAt","<=",now).limit(100).get();
 for(const doc of expired.docs){
  await db.runTransaction(async tx=>{
   const fresh=await tx.get(doc.ref);if(!fresh.exists)return;
   const a=fresh.data();if(a.status!=="live"||!a.endAt||a.endAt.toMillis()>Date.now())return;
   const winnerUid=a.highestBidderUid||null;
   tx.update(doc.ref,{status:"ended",endedAt:FieldValue.serverTimestamp(),winnerUid,winningBid:Number(a.currentBid||a.startingBid||0)});
   if(winnerUid){
    const myCarRef=db.collection("users").doc(winnerUid).collection("my_cars").doc(doc.id);
    tx.set(myCarRef,{auctionId:doc.id,brand:a.brand||"",model:a.model||"",year:a.year||null,imageUrl:a.imageUrl||"",winningBid:Number(a.currentBid||a.startingBid||0),status:"won",wonAt:FieldValue.serverTimestamp()});
   }
  });
 }
});
