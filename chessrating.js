// https://www.chess.com/callback/user/popup/bruffin
// use this for info: https://www.chess.com/news/view/published-data-api
// how it's suppposed to look: URL pattern: https://api.chess.com/pub/player/{username}/stats
// mine: https://api.chess.com/pub/player/bruffin/stats
/*
{"chess_daily":{"last":{"rating":400,"date":1679423619,"rd":350},"record":{"win":1,"loss":0,"draw":0,"time_per_move":98,"timeout_percent":0}},"chess_rapid":{"last":{"rating":2017,"date":1687400216,"rd":107},"best":{"rating":2017,"date":1687400216,"game":"https://www.chess.com/game/live/48472807741"},"record":{"win":960,"loss":778,"draw":73}},"chess_bullet":{"last":{"rating":1383,"date":1639528933,"rd":63},"best":{"rating":1384,"date":1632184902,"game":"https://www.chess.com/game/live/25923574807"},"record":{"win":97,"loss":55,"draw":5}},"chess_blitz":{"last":{"rating":1694,"date":1689482712,"rd":28},"best":{"rating":1839,"date":1687583816,"game":"https://www.chess.com/game/live/81136285023"},"record":{"win":841,"loss":690,"draw":49}},"tactics":{"highest":{"rating":2889,"date":1672710187},"lowest":{"rating":386,"date":1606118825}},"puzzle_rush":{"best":{"total_attempts":50,"score":47}}}
*/
/*! jQuery v3.7.0 | (c) OpenJS Foundation and other contributors | jquery.org/license */
const https = require('https');
https.get('https://api.chess.com/pub/player/hikaru/stats', (response) => {
    let data = '';
    response.on('data', (chunk) => {
        data += chunk;
    });
    response.on('end', () => {
        console.log(data);
    });

}).on("error", (err) => {
    console.log("Error: " + err.message)
})
