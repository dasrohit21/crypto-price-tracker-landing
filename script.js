var btc = document.getElementById("bitcoin");
var eth = document.getElementById("ethereum");
var doge = document.getElementById("dogecoin");



var setting ={
    "async": true,
    "crossDomain": true,
    "url" : "https://api.coingecko.com/api/v3/simple/price?vs_currencies=usd&ids=bitcoin%2CEthereum%2Cdogecoin&names=Bitcoin",
    "method": "GET",
    "headers": {}
}

$.ajax(setting).done(function (response) {
    btc.innerHTML = response.bitcoin.usd;
    eth.innerHTML = response.ethereum.usd;
    doge.innerHTML = response.dogecoin.usd;
})