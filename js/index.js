$(function(){
    $('.menu').mouseenter(function(){
        $('.submenu').stop().slideDown()
    })
    $('.menu').mouseleave(function(){
        $('.submenu').stop().slideUp()
    })
    $('.boxB .hall .hallwrap .highlight1').click(function(e){
        e.preventDefault()
        $('.contentboxB').hide()
        $('.contentboxA').show()
        $('.one').show()
        $('.two').hide()


    })
    $('.boxB .hall .hallwrap .highlight2').click(function(e){
        e.preventDefault()
        $('.contentboxA').hide()
        $('.contentboxB').show()
        $('.two').show()
        $('.one').hide()


    })

})