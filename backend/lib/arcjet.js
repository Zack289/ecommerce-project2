import arcjet, {tokenBucket, shield, detectBot} from "@arcjet/node";
import "dotenv/config"
//this page is for the rate limitation for the user. Like how many time a user can apply for the request to prevent the app crash


//init arcjet

export const aj = arcjet({
    key: process.env.ARCJET_KEY,
    characteristics: ["ip.src"],
    rules:[
        //shield protects your app from common attacks eg. SQL injection, XSS, CSRF attacks
        shield({mode:"LIVE"}),
        detectBot({
            mode:"LIVE",
            //block all bots from except search engines
            allow:[
                "CATEGORY:SEARCH_ENGINE"
            ]
        }),

        //rate limiting

        tokenBucket({
            mode: "LIVE",
            refillRate: 30,
            interval: 5,
            capacity: 20,
        })

    ]
})