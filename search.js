
    hs.graphicsDir = 'js/highslide/graphics/';
    hs.transitions = ['expand', 'crossfade'];
    hs.outlineType = 'rounded-white';
    hs.minWidth = 220;
    hs.minHeight = 220;
    hs.fadeInOut = true;
    hs.dimmingOpacity = 0.55;
    hs.align = 'center';

/*    hs.preserveContent = false;
    hs.useBox = true;

 */


  hs.showCredits = 0;



//hs.align = 'center';
if (hs.registerOverlay) {
	// The white controlbar overlay
	hs.registerOverlay({
		thumbnailId: 'thumb3',
    	overlayId: 'controlbar',
    	position: 'top right',
    	hideOnMouseOut: true
	});
	// The simple semitransparent close button overlay
	hs.registerOverlay({
		thumbnailId: 'thumb2',
		html: '<div class="closebutton"	onclick="return hs.close(this)" title="Close"></div>',
		position: 'top right',
		fade: 2 // fading the semi-transparent overlay looks bad in IE
	});
}

// ONLY FOR THIS EXAMPLE PAGE!
// Initialize wrapper for rounded-white. The default wrapper (drop-shadow)
// is initialized internally.
if (hs.addEventListener && hs.Outline) hs.addEventListener(window, 'load', function () {
	new hs.Outline('rounded-white');
   new hs.Outline('glossy-dark');
});


//hs.minWidth = 220;
//hs.minHeight = 220;
//hs.fadeInOut = true;
//hs.dimmingOpacity = 0.55;
//hs.useBox = true;
//hs.addSlideshow({interval: 3000, repeat: false, useControls: true,fixedControls: true, overlayOptions: {opacity: .7,position: 'bottom center',hideOnMouseOut: true} });



// The gallery example on the front page
var galleryOptions = {
 	outlineType: 'rounded-white',
	dimmingOpacity: 0.8,
	align: 'center',
	transitions: ['expand', 'crossfade'],
	fadeInOut: true,
	marginLeft: 100,
	marginBottom: 80,
	numberPosition: 'caption',
    minWidth: 220,
    minHeight: 220
};

if (hs.addSlideshow) hs.addSlideshow({
    slideshowGroup: 'gallery',
    interval: 3000,
    repeat: false,
    useControls: true,
    fixedControls: true,
    overlayOptions: {opacity: 0.7,position: 'bottom center',hideOnMouseOut: true},
    minWidth: 220,
    minHeight: 220
});
hs.Expander.prototype.onInit = function() {
	hs.marginBottom = (this.slideshowGroup == 'gallery') ? 150 : 15;
}

// focus the name field
hs.Expander.prototype.onAfterExpand = function() {

	if (this.a.id == 'contactAnchor') {
		var iframe = window.frames[this.iframe.name],
			doc = iframe.document;
    	if (doc.getElementById("theForm")) {
        	doc.getElementById("theForm").elements["name"].focus();
    	}

	}
}



function submitToHighslide(form, url) {
     // identify the submit button to start the animation from
    var anchor;
    for (var i = 0; i < form.elements.length; i++) {
    	if (form.elements[i].type == 'submit') {
			anchor = form.elements[i];
			break;
		}
	}
	// open an expander and submit our form when the iframe is ready
    hs.wrapperClassName = 'draggable-header';
    hs.useBox = true;
    hs.minWidth = 220;
    hs.minHeight = 220;
	hs.overrides.push('onAfterExpand');
	hs.htmlExpand(anchor, {
		objectType: 'iframe',
		src: url,
		width: 800,
		height: 600,
		objectHeight: 565,
        onAfterExpand: function(expander) {
        var oIframe = expander.iframe;
        var oDoc = (oIframe.contentWindow || oIframe.contentDocument);
  if (oDoc.document) oDoc = oDoc.document;
  oDoc.forms[0].srchval.value=document.forms["frm_s"].search_t.value;
    return true;
 	}
	});

	// return false to delay the sumbit until the iframe is ready
	return false;
}

function search_text(){
    if (document.forms["frm_s"].search_t.value.length>2){
      var szStr = window.location + "";
      var httpIndex = szStr.indexOf("http://");
     // if (httpIndex != "-1"){
    //    alert("google")
    //  }
    //  else{
        submitToHighslide(document.forms["frm_s"],"searchresult.html")
    //  }
   }
}

function setgo(w, h, g, p){
    hs.useBox = true;
    hs.minWidth = 220;
    hs.minHeight = 220;
    hs.width = w;
    hs.height = h;
    hs.wrapperClassName = 'controls-in-heading';
    hs.slideshowGroup = g;
    hs.useControls = true;
    hs.fixedControls = true;
    hs.overlayOptions = {opacity: 0.7,position: 'bottom center',hideOnMouseOut: true};


if (p != ""){
return {
    width: w,
    height: h,
	slideshowGroup: g,
	outlineType: 'rounded-white',
	dimmingOpacity: 0.8,
	align: 'center',
	transitions: ['expand', 'crossfade'],
 	fadeInOut: true,
	marginLeft: 100,
	marginBottom: 80,
	numberPosition: 'caption',
    captionOverlay: { position: p},
    minWidth: 220,
    minHeight: 220
}}
else {
return {
    width: w,
    height: h,
	slideshowGroup: g,
	outlineType: 'rounded-white',
	dimmingOpacity: 0.8,
	align: 'center',
	transitions: ['expand', 'crossfade'],
 	fadeInOut: true,
	marginLeft: 100,
	marginBottom: 80,
	numberPosition: 'caption',
    minWidth: 220,
    minHeight: 220
}
}
}