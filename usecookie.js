jQuery(document).ready(function(){
	var cookieValue;
  try{
    cookieValue = $.cookie("usecookie");
  } catch(err){
  }
  if(!cookieValue) {
		$('.cookies_message').css("display","block");
	}
	$('.cookies_button').click(function(e){
                	e.preventDefault();
                	$('.cookies_message').fadeOut();
                	$.cookie("usecookie", 1);
	});
});