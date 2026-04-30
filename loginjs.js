$(".input_text").focus(function(){
    $(this).prev('.fa').addclass('glowIcon')
})
$(".input_text").focusout(function(){
    $(this).prev('.fa').removeclass('glowIcon')
})
function msg()
{
	window.alert("you are successfully sign up..! ");
}

function msg1()
{
	window.alert("you are successfully login..! ");
}