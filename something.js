$(document).ready(function(){

    

    $(".info").click(function(){
        $(this).find("i").toggle();
        $(this).next(".info-sub").stop().slideToggle();
    });

    $(".gnb-menu").mouseenter(function(){
        $(this).children(".sub").stop().slideDown();
        $(".headline").addClass("on");
    });
    $(".gnb-menu").mouseleave(function(){
        $(this).children(".sub").stop().slideUp();
        $(".headline").removeClass("on");
    });


    $(".icon>li").hover(function(){
        $(this).stop().fadeToggle();
    });



    let i = $(".slide-btn>li.action").index();
    let w = $(".sec1").width();
    let zeya = $(".mainbanner-deta>li").length;

    // $(".slide-btn>ul>li").click(function(){
    //     i = $(this).index();
    //     $(".slide-btn>ul>li").removeClass("action action2 action3 action4 action5 action6");
    //     $(".slide-btn>ul>li").eq(i).addClass("action action2 action3 action4 action5 action6");

    //     $(".mainbanner-deta").stop().animate({"margin-left": -w*i});
    // });
    

    let autoSlide = setInterval(function(){
                    $(".mainbanner-deta").stop().animate({"margin-left" : "-100%"},500,function(){
                    $(".mainbanner-deta>li").first().appendTo(".mainbanner-deta");

                    $(".mainbanner-deta").css({"margin-left" : "0%"});

                    if(i == zeya -  1){
                        i = 0;
                    }
                    else{
                        i++;
                    }
                    $(".slide-btn>ul>li").removeClass("action");
                    $(".slide-btn>ul>li").eq(i).addClass("action");
                    // $(".slide-btn>ul>li").removeClass("action");
                    // $(".slide-btn>ul>li").eq(i).addClass("action");
                    });



                    

                }, 1000);
            
    // let slide = setInterval(function(){
    //                 // if(i == 0){
    //                 //     i = 0;
    //                 // }
    //                 // else{
    //                 //     i++;
    //                 // }

    //                 if(i == 4){
    //                     i = 0;
    //                 }
    //                 else{
    //                     i++;
    //                 }
    //                 $(".slide-btn>ul>li").removeClass("action");
    //                 $(".slide-btn>ul>li").eq(i).addClass("action");
    //             },1000);


            // $(".sec1").mouseenter(function(){
            //     clearInterval(autoSlide);
            //     clearInterval(Slide);
            // });

            // $(".sec1").mouseleave(function(){
            //     autoSlide = setInterval(function(){
            //         $(".mainbanner-deta").stop().animate({"margin-left" : "-100%"},500,function(){
            //         $(".mainbanner-deta>li").first().appendTo(".mainbanner-deta");

            //         $(".mainbanner-deta").css({"margin-left" : "0%"});
            //         // $(".slide-btn>ul>li").removeClass("action");
            //         // $(".slide-btn>ul>li").eq(i).addClass("action");
            //         });
            //     },2000);

            //     slide = setInterval(function(){
            //         if(i == zeya - 1){
            //             i = 0;
            //         }
            //         else{
            //             i++;
            //         }
            //         $(".slide-btn>ul>li").removeClass("action");
            //         $(".slide-btn>ul>li").eq(i).addClass("action");
            //     },1000);
            // });





    // best wish etc
    $(".bestdetail").mouseenter(function(){
        let i = $(this).index();
        $(this).children(".b-txt").eq(i).addClass("active");
    });
    $(".bestdetail").mouseleave(function(){
        let i = $(this).index();
        $(this).children(".b-txt").eq(i).removeClass("active");
    });

    // new with
    $(".newprod").mouseenter(function(){
        let i = $(this).index();
        $(this).children(".n-txt").eq(i).addClass("current");
    });
    $(".newprod").mouseleave(function(){
        let i = $(this).index();
        $(this).children(".n-txt").eq(i).removeClass("current");
    });


    // more btn
    $(".more-btn").click(function(){
        $(this).addClass("bg");
    });
    $(".more-btn").dblclick(function(){
        $(this).removeClass("bg");
        $(this).stop().show();
    });


    $(".allprod").mouseenter(function(){
        let i = $(this).index();
        $(this).children(".a-txt").eq(i).addClass("current2");
    });
    $(".allprod").mouseleave(function(){
        let i = $(this).index();
        $(this).children(".a-txt").eq(i).removeClass("current2");
    });
});