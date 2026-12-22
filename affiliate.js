/* Strange Texas — Amazon affiliate "shelf".
 *
 * TO ACTIVATE: put your Amazon Associates tracking tag between the quotes
 * on the AMAZON_TAG line below (for example "strangetx-20"), then commit.
 * Until a tag is set, NOTHING renders — so this file is safe to ship as-is.
 *
 * TO PAUSE OR RESUME: use SHELF_ENABLED below. Keep the tag itself on record.
 *
 * One tag here activates the shelf on every article at once.
 */
(function () {
  "use strict";

  var AMAZON_TAG = "strangetexa05-20"; // Amazon Associates tag (kept on record)

  // Commercial switch. false = the shelf and its disclosure are not shown anywhere.
  // Paused 22 Dec 2026 until Associates eligibility (tax information, account
  // status) is confirmed. Set to true only after that check and an update of
  // privacy.html#affiliate.
  var SHELF_ENABLED = false;

  if (!SHELF_ENABLED || !AMAZON_TAG) return; // stays completely invisible

  // Themed reading lists. Search-based links (no fragile product IDs).
  var SHELVES = {
    folklore: ["Weird Texas legends & folklore", "Texas cryptids & monsters", "Texas ghost & mystery stories"],
    haunted:  ["Haunted Texas guide", "Texas ghost stories", "Most haunted places in Texas"],
    travel:   ["Texas travel guide", "Big Bend National Park guidebook", "Texas state parks & hiking"],
    crime:    ["Texas true crime", "Unsolved murders true crime", "Texas cold cases"],
    nature:   ["Texas wildlife field guide", "Texas natural history", "Texas weather & the sky"],
    culture:  ["Texas history & culture", "Texas roadside oddities", "Texas festivals & folklife"]
  };

  function amazon(query) {
    return "https://www.amazon.com/s?k=" + encodeURIComponent(query) +
           "&tag=" + encodeURIComponent(AMAZON_TAG);
  }

  var css =
    ".strange-shelf{margin-top:3.5rem;padding:1.8rem 2rem;background:rgba(200,134,10,0.04);border:1px solid rgba(200,134,10,0.15);}" +
    ".strange-shelf .shelf-title{font-family:'Cinzel Decorative',serif;font-size:0.9rem;color:#c8860a;letter-spacing:0.06em;display:block;margin-bottom:1.1rem;}" +
    ".strange-shelf .shelf-list{list-style:none;margin:0;padding:0;}" +
    ".strange-shelf .shelf-list li{margin-bottom:0.65rem;}" +
    ".strange-shelf .shelf-link{color:#e8dcc8;text-decoration:none;font-size:0.95rem;border-bottom:1px solid rgba(200,134,10,0.25);transition:color .2s;}" +
    ".strange-shelf .shelf-link:hover{color:#c8860a;}" +
    ".strange-shelf .shelf-disclosure{margin:0 0 1rem;font-size:0.78rem;font-style:italic;color:rgba(232,220,200,0.6);}" +
    ".strange-shelf .shelf-disclosure a{color:#c8860a;}";

  var style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  var boxes = document.querySelectorAll("[data-shelf]");
  for (var i = 0; i < boxes.length; i++) {
    var el = boxes[i];
    var items = SHELVES[el.getAttribute("data-shelf")] || SHELVES.folklore;
    var html = '<span class="shelf-title">From the Strange Texas Shelf</span>' +
               '<p class="shelf-disclosure">As an Amazon Associate I earn from qualifying purchases. ' +
               'The links below go to Amazon. <a href="/privacy.html#affiliate">Learn more</a>.</p>' +
               '<ul class="shelf-list">';
    for (var j = 0; j < items.length; j++) {
      html += '<li><a class="shelf-link" href="' + amazon(items[j]) +
              '" target="_blank" rel="sponsored noopener nofollow">' + items[j] + ' &rarr;</a></li>';
    }
    html += '</ul>';
    el.innerHTML = html;
  }
})();
