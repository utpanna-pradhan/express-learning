// require("dotenv").config(); 
import "dotenv/config"; // Ensure dotenv is configured
import express from "express"; // Importing express
const app = express();

const githubData ={
  "login": "utpanna-pradhan",
  "id": 86591327,
  "node_id": "MDQ6VXNlcjg2NTkxMzI3",
  "avatar_url": "https://avatars.githubusercontent.com/u/86591327?v=4",
  "gravatar_id": "",
  "url": "https://api.github.com/users/utpanna-pradhan",
  "html_url": "https://github.com/utpanna-pradhan",
  "followers_url": "https://api.github.com/users/utpanna-pradhan/followers",
  "following_url": "https://api.github.com/users/utpanna-pradhan/following{/other_user}",
  "gists_url": "https://api.github.com/users/utpanna-pradhan/gists{/gist_id}",
  "starred_url": "https://api.github.com/users/utpanna-pradhan/starred{/owner}{/repo}",
  "subscriptions_url": "https://api.github.com/users/utpanna-pradhan/subscriptions",
  "organizations_url": "https://api.github.com/users/utpanna-pradhan/orgs",
  "repos_url": "https://api.github.com/users/utpanna-pradhan/repos",
  "events_url": "https://api.github.com/users/utpanna-pradhan/events{/privacy}",
  "received_events_url": "https://api.github.com/users/utpanna-pradhan/received_events",
  "type": "User",
  "user_view_type": "public",
  "site_admin": false,
  "name": "Utpanna Pradhan",
  "company": null,
  "blog": "",
  "location": null,
  "email": null,
  "hireable": true,
  "bio": "Hey there! I am Utpanna, a frontend developer who loves building interactive and easy-to-use websites. ",
  "twitter_username": "UtpannaPradhan",
  "public_repos": 88,
  "public_gists": 0,
  "followers": 2,
  "following": 3,
  "created_at": "2021-06-28T06:58:33Z",
  "updated_at": "2025-07-24T15:43:48Z"
};
const Jokes =[
  {
    id:1,
    title:"Joke 1",
    content:"Why don't scientists trust atoms? Because they make up everything!"
  },
  {
    id:2,
    title:"Joke 2",
    content:"Why did the scarecrow win an award? Because he was outstanding in his field!"
  },
  {
    id:3,
    title:"Joke 3",
    content:"What do you call fake spaghetti? An impasta!"
  },
  {
    id:4,
    title:"Joke 4",
    content:"Why did the bicycle fall over? Because it was two-tired!"
  }
];

app.get("/", (req, res) => {
  res.send("hello");
});

app.get("/twitter", (req, res) => {
  res.send("Utpanna");
});

app.get("/login", (req, res) => {
  res.send("<h1>user has to be logged in </h1>");
});

app.get("/github",(req,res)=>{
    res.json(githubData)
})
app.get('/api/jokes',(req,res)=>{
  res.send(Jokes)
})
const port = process.env.PORT || 3001;
app.listen(port, () => {
  console.log(`app listening on port ${port}`);
});
