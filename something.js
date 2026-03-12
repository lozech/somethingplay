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



    let i = $(".slide-btn ul li.action").index(); 
    let zeya = $(".mainbanner-deta>li").length; 

    $(".mainbanner-deta>li").hide().eq(0).show(); 
    
    let autoSlide = setInterval(function(){ 
        let next = (i + 1) % zeya; 
        $(".mainbanner-deta>li").eq(i).stop(true,true).fadeOut(800); 
        $(".mainbanner-deta>li").eq(next).stop(true,true).fadeIn(800); 
        i = next; 
        $(".slide-btn>ul>li").removeClass("action"); 
        $(".slide-btn>ul>li").eq(i).addClass("action"); 
    }, 3000);

    // best wish etc
    $(".bestdetail").mouseenter(function(){
        let i = $(this).index();
        $(this).children(".b-txt").addClass("active");
    });
    $(".bestdetail").mouseleave(function(){
        let i = $(this).index();
        $(this).children(".b-txt").removeClass("active");
    });

    // new with
    $(".newprod").mouseenter(function(){
        let i = $(this).index();
        $(this).children(".n-txt").addClass("current");
    });
    $(".newprod").mouseleave(function(){
        let i = $(this).index();
        $(this).children(".n-txt").removeClass("current");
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
        $(this).children(".a-txt").addClass("current2");
    });
    $(".allprod").mouseleave(function(){
        let i = $(this).index();
        $(this).children(".a-txt").removeClass("current2");
    });
});