let spaceAside = $(".asideBar").innerWidth();
let spaceFromLeft = $(".asideBar").css("left");
$("#menu").click(function () {
    let spaceAside = $(".asideBar").innerWidth();
    let spaceFromLeft = $(".asideBar").css("left");
    if (spaceFromLeft == "0px") {
        $(".asideBar").animate({ left: -spaceAside }, 1000)
    }
    else {
        $(".asideBar").animate({ left: 0 }, 1000)
    }
})
$(".closeIcon").click(function () {
    $(".asideBar").animate({ left: -spaceAside }, 1000)
})

let titles = $(".title");
let parags = $(".parag");
// $(".title").eq(0).slideDown();
$(".parag").not(0).slideUp(0);
for (let i = 0; i < titles.length; i++) {
    titles[i].addEventListener("click", function () {
        $(".parag").eq(i).slideToggle(1000);
        $(".parag").not(parags[i]).slideUp(500)
    })
}


function dateCount() {
    let nowDate = new Date();
    let eventDate = new Date("30-june-2027")
    let counter = eventDate.getTime() - nowDate.getTime();
    // console.log(counter);
    let s = Math.floor(counter / 1000);
    let m = Math.floor(s / 60);
    let h = Math.floor(m / 60);
    let d = Math.floor(h / 24);
    // console.log(s);
    // console.log(m);
    // console.log(h);
    // console.log(d);

    $(".divs").html(`
        <div class="col-lg-3 col-md-6 col-sm-12 ">
                    <div class="content py-5 my-4 text-center">
                        <h2>${d} D</h2>
                    </div>
                </div>
                <div class="col-lg-3 col-md-6 col-sm-12 ">
                    <div class="content py-5 my-4 text-center">
                        <h2>${h} h</h2>
                    </div>
                </div>
                <div class="col-lg-3 col-md-6 col-sm-12 ">
                    <div class="content py-5 my-4 text-center">
                        <h2>${m} m</h2>
                    </div>
                </div>
                <div class="col-lg-3 col-md-6 col-sm-12 ">
                    <div class="content py-5 my-4 text-center">
                        <h2>${s} s</h2>
                    </div>
                </div>`)

    if (d <= 0 && h <= 0 && m <= 0 && s <= 0) {
        $(".divs").html(`
            <div class="col-lg-3 col-md-6 col-sm-12 pt-5">
                        <div class="content py-5 my-4 text-center">
                            <h2>0 D</h2>
                        </div>
                    </div>
                    <div class="col-lg-3 col-md-6 col-sm-12 pt-5">
                        <div class="content py-5 my-4 text-center">
                            <h2>0 h</h2>
                        </div>
                    </div>
                    <div class="col-lg-3 col-md-6 col-sm-12 pt-5">
                        <div class="content py-5 my-4 text-center">
                            <h2>0 m</h2>
                        </div>
                    </div>
                    <div class="col-lg-3 col-md-6 col-sm-12 pt-5">
                        <div class="content py-5 my-4 text-center">
                            <h2>0 s</h2>
                        </div>
                    </div>`)
    }
}
dateCount();

$(".nav li a").click(function () {
    let id = $(this).attr("href");
    let spaceToTop = $(id).offset().top;
    $("body , html").animate({ scrollTop: spaceToTop }, 2000);
})


function limitNumber() {
    let limit = 100;
    $("textarea").keyup(function () {
        let text = $(this).val().length;
        let textNum = limit - text;
        if (textNum <= 0) {
            $("#number").html("your available character finished ");
        }
        else {
            $("#number").html(textNum);
        }
    })
}
limitNumber();