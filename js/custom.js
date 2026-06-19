(function ($) {
	"use strict";
	$(window).on("load", function () {
		$("#preloader").delay(1000).animate({
			opacity: "0"
		}, 300, function () {
			$("#preloader").css("display", "none");
		});
	});

	/*--------------------------
	 Fixed Header
	---------------------------- */
	var fixed_top = $(".header-section");
	$(window).on("scroll", function () {
		if ($(window).scrollTop() > 50) {
			fixed_top.addClass("animated fadeInDown menu-fixed");
		}
		else {
			fixed_top.removeClass("animated fadeInDown menu-fixed");
		}
	});
	/*--------------------------
	 Header Searchbox
	---------------------------- */
	$('.header-searchtrigger').on('click', function () {
		$(this).find('.fa').toggleClass('fa-search fa-close');
		$(this).siblings('.header-searchbox').toggleClass('is-visible');
	});
	/*--------------------------
	Mobile Menu
	---------------------------- */
	$('nav.in-navigation').meanmenu({
		meanMenuOpen: '<i class="fa fa-bars"></i>',
		meanMenuClose: '<i class="fa fa-close"></i>',
		meanMenuCloseSize: '18px',
		meanScreenWidth: '991',
		meanExpandableChildren: true,
		meanMenuContainer: '.mobile-menu',
		onePage: true
	});

	/* =======================================
		Main Slider
	=======================================*/
	if ($('.main-slider-carousel').length) {
		$('.main-slider-carousel').owlCarousel({
			loop: true,
			margin: 0,
			nav: true,
			animateOut: 'slideOutDown',
			animateIn: 'fadeIn',
			active: true,
			smartSpeed: 2000,
			autoplay: 5000,
			navText: ['<span class="fa fa-angle-left"></span>', '<span class="fa fa-angle-right"></span>'],
			responsive: {
				0: {
					items: 1
				},
				600: {
					items: 1
				},
				1200: {
					items: 1
				}
			}
		});
	}
	/*--------------------------
	Counter Section
	---------------------------- */
	$('.Count').each(function () {
		"use strict";
		$(this).prop('Counter', 0).animate({
			Counter: $(this).text()
		}, {
			duration: 10000,
			easing: 'swing',
			step: function (now) {
				$(this).text(Math.ceil(now));
			}
		});
	});
	$('.partners').owlCarousel({
		loop: true,
		margin: 10,
		autoplay: true,
		smartSpeed: 900,
		autoplayTimeout: 3000,
		responsive: {
			0: {
				items: 1
			},
			600: {
				items: 1
			},
			700: {
				items: 3
			},
			1000: {
				items: 4
			},
			1300: {
				items: 5
			},
			1600: {
				items: 5
			}
		}
	});
	/*--------------------------
	scrollUp
	---------------------------- */
	$.scrollUp({
		scrollText: '<i class="fa fa-arrow-up"></i>',
		easingType: 'linear',
		scrollSpeed: 900,
		animation: 'fade'
	});
	/*--------------------------
	  MagnificPopup
	---------------------------- */
	$('.photo-overlay .zoom-icon a').magnificPopup({
		type: 'image',
		gallery: {
			enabled: true
		}
	});
	// map zooming 	 
	$('.google-map').on('click', function () {
		$('.google-map').find('iframe').css("pointer-events", "auto");
	});
	/*------------------------------------------------------------------
	FAQ
	------------------------------------------------------------------*/
	/*---------------------
	Accordion Box
	--------------------- */
	if ($('.accordion-box').length) {
		$(".accordion-box").on('click', '.acc-btn', function () {

			var outerBox = $(this).parents('.accordion-box');
			var target = $(this).parents('.accordion');

			if ($(this).hasClass('active') !== true) {
				$(outerBox).find('.accordion .acc-btn').removeClass('active');
			}

			if ($(this).next('.acc-content').is(':visible')) {
				return false;
			} else {
				$(this).addClass('active');
				$(outerBox).children('.accordion').removeClass('active-block');
				$(outerBox).find('.accordion').children('.acc-content').slideUp(300);
				target.addClass('active-block');
				$(this).next('.acc-content').slideDown(300);
			}
		});
	}
	/*--------------------------
	Two Item Carousel
	---------------------------- */
	if ($('.two-item-carousel').length) {
		$('.two-item-carousel').owlCarousel({
			loop: true,
			margin: 70,
			nav: true,
			smartSpeed: 500,
			autoplay: 5000,
			navText: ['<i class="fa fa-angle-left"></i>', '<i class="fa fa-angle-right"></i>'],
			responsive: {
				0: {
					items: 1,
					margin: 10
				},
				600: {
					items: 1,
					margin: 20
				},
				800: {
					items: 1,
					margin: 20
				},
				1024: {
					items: 3,
					margin: 20
				},
				1200: {
					items: 3,
					margin: 20
				}
			}
		});
	}


})(jQuery);

/*------------------------------
Counter start
------------------- */

// document.getElementById("contact-form").addEventListener("submit", function (e) {

// 	e.preventDefault();

// 	let name = document.getElementById("name").value.trim();
// 	let email = document.getElementById("email").value.trim();
// 	let phone = document.getElementById("phone").value.trim();
// 	let company = document.getElementById("company_name").value.trim();
// 	let message = document.getElementById("message").value.trim();
// 	let msgBox = document.getElementById("form-message");

// 	msgBox.innerHTML = "";

// 	/* VALIDATION */

// 	if (name.length < 3) {
// 		msgBox.innerHTML = "<div style='color:red'>Name must be at least 3 characters</div>";
// 		return;
// 	}

// 	let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

// 	if (!email.match(emailPattern)) {
// 		msgBox.innerHTML = "<div style='color:red'>Enter valid email</div>";
// 		return;
// 	}

// 	if (phone !== "" && !/^[0-9]{10,15}$/.test(phone)) {
// 		msgBox.innerHTML = "<div style='color:red'>Enter valid phone number</div>";
// 		return;
// 	}

// 	if (message.length < 10) {
// 		msgBox.innerHTML = "<div style='color:red'>Message must be at least 10 characters</div>";
// 		return;
// 	}

// 	/* SEND DATA USING DOM */

// 	let data = {
// 		name: name,
// 		email: email,
// 		phone: phone,
// 		company_name: company,
// 		message: message
// 	};

// 	fetch("sendmail.php", {
// 		method: "POST",
// 		headers: {
// 			"Content-Type": "application/json"
// 		},
// 		body: JSON.stringify(data)
// 	})
// 		.then(res => res.text())
// 		.then(response => {

// 			msgBox.innerHTML = "<div style='color:green'>" + response + "</div>";
// 			document.getElementById("contact-form").reset();

// 		})
// 		.catch(error => {

// 			msgBox.innerHTML = "<div style='color:red'>Something went wrong</div>";

// 		});

// });




let contactForm = document.getElementById("contact-form");
if (contactForm) {
	contactForm.addEventListener("submit", function (e) {
		e.preventDefault();

		let name = document.getElementById("name").value.trim();
		let email = document.getElementById("email").value.trim();
		let phone = document.getElementById("phone").value.trim();
		let company = document.getElementById("company_name").value.trim();
		let message = document.getElementById("message").value.trim();

		let msgBox = document.getElementById("form-message");

		msgBox.innerHTML = "";

		if (name == "" || email == "" || phone == "" || company == "" || message == "") {
			Swal.fire({
				icon: 'warning',
				title: 'Missing Fields',
				text: 'Please fill all fields'
			});
			return;
		}

		if (name.length < 3) {
			msgBox.innerHTML = "<div style='color:red'>Name must be at least 3 characters</div>";
			return;
		}

		let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

		if (!email.match(emailPattern)) {
			msgBox.innerHTML = "<div style='color:red'>Enter valid email</div>";
			return;
		}

		if (!/^[0-9]{10,15}$/.test(phone)) {
			msgBox.innerHTML = "<div style='color:red'>Enter valid phone number</div>";
			return;
		}

		let data = {
			name: name,
			email: email,
			phone: phone,
			company_name: company,
			message: message
		};

		Swal.fire({
			title: 'Please Wait...',
			text: 'Sending your message',
			allowOutsideClick: false,
			didOpen: () => {
				Swal.showLoading();
			}
		});

		fetch("sendmail.php", {
			method: "POST",
			headers: {
				"Content-Type": "application/json"
			},
			body: JSON.stringify(data)
		})
			.then(response => response.json())
			.then(result => {
				if (result.status === "success") {
					Swal.fire({
						icon: "success",
						title: "Mail Sent Successfully",
						timer: 5000,
						showConfirmButton: false
					});
					contactForm.reset();
				} else {
					Swal.fire({
						icon: "error",
						title: "Mail Failed",
						text: result.message
					});
				}
			})
			.catch(error => {
				Swal.fire({
					icon: "error",
					title: "Server Error",
					text: "Please try again"
				});
			});
	});
}