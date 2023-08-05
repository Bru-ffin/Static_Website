function getMessage() {
    console.log("This is the first message...");
    setTimeout(() => {
        console.log("This is the third message...");
    }, 3000)
    console.log("This is the second message...");
};
const fakeRequestPromise = (url) => {
    return new Promise((resolve, reject) => {
        const delay = Math.floor(Math.random() * (4500)) + 500;
        setTimeout(() => {
            if (delay > 4000) {
                reject('Connection Timed Out.')
            }
            else {
                resolve(`Here is your fake data from ${url}`)
            }
        }, delay)
    });
}
/*
    fakeRequestPromise("google.com/oreo")
        .then(() => {
            console.log("It worked! (oreo)")
            fakeRequestPromise("google.com/milk")
                .then(() => {
                    console.log("It worked! (milk)")
                    fakeRequestPromise("google.com/glass")
                        .then(() => {
                            console.log("It worked! (glass)")
                        }).catch(() => {
                            console.log("Error. (glass)")
                        });
                }).catch(() => {
                    console.log("Error. (milk)")
                });
        }).catch(() => {
            console.log("Error. (oreo)")
        });
    */
// The difference between these two is that the version below isn't nested and has only one catch condition for if the request fails.
fakeRequestPromise("google.com/oreo")
    .then((data) => {
        console.log(data)
        return fakeRequestPromise("google.com/milk")
    })
    .then((data) => {
        console.log(data)
        return fakeRequestPromise("google.com/glass")
    })
    .then((data) => {

        console.log(data)
    })
    .catch((err) => {
        console.log(err)
    })
