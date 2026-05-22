window.onload = function() {


    var link1 = document.querySelectorAll(".nav-link")[0];
    var link2 = document.querySelectorAll(".nav-link")[1];
    var link3 = document.querySelectorAll(".nav-link")[2];
    var link4 = document.querySelectorAll(".nav-link")[3];

   
    var page1 = document.getElementById("home");
    var page2 = document.getElementById("about");
    var page3 = document.getElementById("destinations");
    var page4 = document.getElementById("contact");

   
    var sub1 = document.getElementById("dest-cagsawa");
    var sub2 = document.getElementById("dest-caramoan");
    var sub3 = document.getElementById("dest-bulusan");
    var sub4 = document.getElementById("dest-calaguas");

    var allPages = document.querySelectorAll(".page-panel");
    var allLinks = document.querySelectorAll(".nav-link");
    var cards = document.querySelectorAll(".accordion-card");

   
    function clearEverything() {
        
        for (var i = 0; i < allPages.length; i++) {
            allPages[i].classList.remove("active");
        }
        
        for (var j = 0; j < allLinks.length; j++) {
            allLinks[j].classList.remove("active");
        }
    }

    function goPage(name) {
        clearEverything();

        switch(name) {
            case "home":
                page1.classList.add("active");
                link1.classList.add("active");
                break;
            case "about":
                page2.classList.add("active");
                link2.classList.add("active");
                break;
            case "destinations":
                page3.classList.add("active");
                link3.classList.add("active");
                break;
            case "contact":
                page4.classList.add("active");
                link4.classList.add("active");
                break;
            case "cagsawa":
                sub1.classList.add("active");
                link3.classList.add("active");
                break;
            case "caramoan":
                sub2.classList.add("active");
                link3.classList.add("active");
                break;
            case "bulusan":
                sub3.classList.add("active");
                link3.classList.add("active");
                break;
            case "calaguas":
                sub4.classList.add("active");
                link3.classList.add("active");
                break;
        }
    }

   
    link1.onclick = function(e) { e.preventDefault(); goPage("home"); };
    link2.onclick = function(e) { e.preventDefault(); goPage("about"); };
    link3.onclick = function(e) { e.preventDefault(); goPage("destinations"); };
    link4.onclick = function(e) { e.preventDefault(); goPage("contact"); };


    var homeExploreBtn = document.querySelector(".explore-btn-link");
    homeExploreBtn.onclick = function(e) { 
        e.preventDefault(); 
        goPage("destinations"); 
    };

    
    for (var k = 0; k < cards.length; k++) {
        cards[k].onclick = function() {
            
            if (this.classList.contains("active")) {
               
            } else {
                
                for (var m = 0; m < cards.length; m++) {
                    cards[m].classList.remove("active");
                }
               
                this.classList.add("active");
            }
        };
    }

    
    var viewBtns = document.querySelectorAll(".inner-view-btn");
    for (var n = 0; n < viewBtns.length; n++) {
        viewBtns[n].onclick = function(e) {
            e.stopPropagation(); 
            var target = this.getAttribute("data-target");
            
            if (target == "dest-cagsawa") { goPage("cagsawa"); }
            else if (target == "dest-caramoan") { goPage("caramoan"); }
            else if (target == "dest-bulusan") { goPage("bulusan"); }
            else if (target == "dest-calaguas") { goPage("calaguas"); }
        };
    }

   
    var backBtns = document.querySelectorAll(".back-arrow-btn");
    for (var p = 0; p < backBtns.length; p++) {
        backBtns[p].onclick = function() {
            goPage("destinations");
        };
    }

var form = document.getElementById("fb-form");

if (form) {
    form.onsubmit = function(e) {
        e.preventDefault();
        
        var fn = document.getElementById("f-name").value;
        var ln = document.getElementById("l-name").value;
        var name = fn + " " + ln;
        var txt = document.getElementById("msg").value;
        var list = document.getElementById("feed-out");
        
        if (name.trim() !== "" && txt.trim() !== "") {
            var ph = list.querySelector(".placeholder-item");
            if (ph) { ph.remove(); }
            
            var item = document.createElement("div");
            item.className = "comment-item";
            item.innerHTML = "<div class='comment-user' style='font-weight:700; color:#fff; margin-bottom:4px;'>" + name + "</div><p class='comment-msg' style='margin:0 0 15px 0; color:#fff; opacity:0.9;'>" + txt + "</p>";
            
            list.insertBefore(item, list.firstChild);
            form.reset();
        }
    };
}
};