// ==UserScript==
// @name         Fix FF XiV Store UX
// @namespace    https://audaki.de/
// @version      1.0
// @description  Fix FF XiV Store UX so you can MIDDLE CLICK WOW
// @author       audaki
// @match        https://store.finalfantasyxiv.com/ffxivstore/*
// @icon         https://de.finalfantasyxiv.com/favicon.ico
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    var generateHrefs = function() {
        document.querySelectorAll('.item-card:not([href])').forEach(function(card) {
            if (!card.href && card.__vue__ && card.__vue__._props && card.__vue__._props.item && card.__vue__._props.item.id) {
                try {
                    card.href = "https://store.finalfantasyxiv.com/ffxivstore/de-de/product/" + card.__vue__._props.item.id;
                } catch (e) {}
            }
        });
    };


    window.addEventListener('load', generateHrefs);
    window.setTimeout(generateHrefs, 250);
    window.setTimeout(generateHrefs, 500);
    window.setTimeout(generateHrefs, 750);
    window.setInterval(generateHrefs, 1000);
})();
