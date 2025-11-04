const functions = require("firebase-functions");
const admin = require("firebase-admin");
admin.initializeApp();

// http request 1
exports.randomNumber = functions.https.onRequest((request, response) => {
  const number = Math.round(Math.random() * 100);
  response.send(number.toString());
});

// http callable function
exports.sayHello = functions.https.onCall((data, context) => {
  // const name = data.name;
  return `hello world`;
});

exports.logActivities = functions.firestore.document("/posts/{id}")
    .onCreate((snap, context) => {
      console.log("POST DATA");
      console.log(snap.data());

      // const collection = context.params.collection;
      const id = context.params.id;


      const activities = admin.firestore().collection("activities");

      return activities.add({
        text: "a new post was created",
        post_id: id,
      });
    });
