$(document).ready(function(){
	
	$(".inquiry-btn").on("click", function(){
		$("#callback-form").submit();
		return false;
	});

	$("#login-form").submit(function(){
		var form = $( "#login-form" ).validate();
		var faults = $('.validate').filter(function() {return $(this).data('required') && $(this).val() === "";});

		if($('#login-form').valid() == false) {
			return $('#login-form').valid();
		}
		
		if(form.valid()) {
			var dataCart;
			$.ajax({
				async:false, type: "POST", cache: false, url: $("#login_url").val(),
				data: {"login_email": $("#login_email").val(), "login_password": $("#login_password").val()},		
				success: function(response){dataCart = response;}
			});	
			data = $.parseJSON(dataCart);
			if (data.error == 'no_user') $("#login_msg").html(data.error_txt);
			if (data.error == 'user_logged') {
				$("#login_msg").html(data.error_txt);
				location.href = data.locationHref;
			}
			return false;
		}
		
		return false;
	});
	
	$("#contact-form").submit(function(){
		var form = $( "#contact-form" ).validate();
		var faults = $('.validate').filter(function() {return $(this).data('required') && $(this).val() === "";});

		if($('#contact-form').valid() == false) {
			return $('#contact-form').valid();
		}
		
		if(form.valid()) {
			$("#contact-form #contact-button").hide();
			$("#contact-form .startup_send").css("display","inline-block");
			
			var dataCart;
			$.ajax({
				async:false, type: "POST", cache: false, url: $("#cf-hidden-field").val(),
				data: {"datastring": $("#contact-form").serialize(), "action": "contact-form"},		
				success: function(response){dataCart = response;}
			});	
			
			return false;
		}
		
		return false;
	});	
	
	$("#contact-form").validate({

       rules:{

            name_query:{
                required: true,						
            },		
            mail_query:{
                required: true,	
				email: true,
            },
            message_query:{
                required: true,						
            },			
       },

       messages:{

            name_query:{
                required: 'This field id required',
            },
           mail_query:{
                required: 'This field id required',
                email: 'Enter valid email',
            },
           
           message_query:{
                required: 'This field id required',
            },			
       }
	});	

	$("#callback-form").submit(function(){
		var form = $( "#callback-form" ).validate();
		var faults = $('.validate').filter(function() {return $(this).data('required') && $(this).val() === "";});

		if($('#callback-form').valid() == false) {
			return $('#callback-form').valid();
		}
		
		if(form.valid()) {
			$("#callback-form .inquiry-btn").hide();
			$("#callback-form .startup_send").css("display","inline-block");
			var dataCart;
			$.ajax({
				async:false, type: "POST", cache: false, url: $("#cb-hidden-field").val(),
				data: {"datastring": $("#callback-form").serialize(), "action": "callback-form"},		
				success: function(response){dataCart = response;}
			});	
			
			return false;
		}
		
		return false;
	});	
	
	$("#callback-form").validate({

       rules:{

            question_type:{
                required: true,						
            },		
            em_type:{
                required: true,	
				email: true,
            },				
            msg_type:{
                required: true,						
            },			
       },

       messages:{

            question_type:{
                required: 'This field id required',
            },
			
            em_type:{
                required: 'This field id required',
            },			

            msg_type:{
                required: 'This field id required',
            },			
       }
	});		
	
		$('input[name=invoice]', '#register-form').change(function() {
			if ($('input[name=invoice]:checked', '#register-form').val() == 1) {
				$('#register_company').attr('required', 'required');
				$('#register_company_id').attr('required', 'required');
				$('#register_company_address').attr('required', 'required');
				
				$('#register_company_req').show();
				$('#register_company_id_req').show();
				$('#register_company_address_req').show();			
			}
			
			if ($('input[name=invoice]:checked', '#register-form').val() == 0) {
				$('#register_company').removeAttr('required');
				$('#register_company_id').removeAttr('required');
				$('#register_company_address').removeAttr('required');
				
				$('#register_company_req').hide();
				$('#register_company_id_req').hide();
				$('#register_company_address_req').hide();	

				$('label[for="register_company"]').hide();
				$('label[for="register_company_id"]').hide();
				$('label[for="register_company_address"]').hide();
			}				
		});
	
	$("#register-form").submit(function(){
	
		if ($('input[name=invoice]:checked', '#register-form').val() == 1) {
			$('#register_company').attr('required', 'required');
			$('#register_company_id').attr('required', 'required');
			$('#register_company_address').attr('required', 'required');
			
			$('#register_company_req').show();
			$('#register_company_id_req').show();
			$('#register_company_address_req').show();			
		}
		
		if ($('input[name=invoice]:checked', '#register-form').val() == 0) {
			$('#register_company').removeAttr('required');
			$('#register_company_id').removeAttr('required');
			$('#register_company_address').removeAttr('required');
			
			$('#register_company_req').hide();
			$('#register_company_id_req').hide();
			$('#register_company_address_req').hide();			
		}		
		var form = $( "#register-form" ).validate();
		var faults = $('.validate').filter(function() {return $(this).data('required') && $(this).val() === "";});

		if($('#register-form').valid() == false) {
			return $('#register-form').valid();
		}
		
		if(form.valid()) {
			return true;
		}
		
		return false;
	});	
	
		$("#register-form").submit(function(){
	
		if ($('input[name=invoice]:checked', '#register-form').val() == 1) {
			$('#register_company').attr('required', 'required');
			$('#register_company_id').attr('required', 'required');
			$('#register_company_address').attr('required', 'required');
			
			$('#register_company_req').show();
			$('#register_company_id_req').show();
			$('#register_company_address_req').show();			
		}
		
		if ($('input[name=invoice]:checked', '#register-form').val() == 0) {
			$('#register_company').removeAttr('required');
			$('#register_company_id').removeAttr('required');
			$('#register_company_address').removeAttr('required');
			
			$('#register_company_req').hide();
			$('#register_company_id_req').hide();
			$('#register_company_address_req').hide();			
		}		
		var form = $( "#register-form" ).validate();
		var faults = $('.validate').filter(function() {return $(this).data('required') && $(this).val() === "";});

		if($('#register-form').valid() == false) {
			return $('#register-form').valid();
		}
		
		if(form.valid()) {
			return true;
		}
		
		return false;
	});	
	
	$("#order-form").submit(function(){
		$('input[name=invoice]', '#order-form').change(function() {
			if ($('input[name=invoice]:checked', '#order-form').val() == 1) {
				$('#register_company').attr('required', 'required');
				$('#register_company_id').attr('required', 'required');
				$('#register_company_address').attr('required', 'required');
				
				$('#register_company_req').show();
				$('#register_company_id_req').show();
				$('#register_company_address_req').show();			
				$('.chc').show();
			}
			
			if ($('input[name=invoice]:checked', '#order-form').val() == 0) {
				$('#register_company').removeAttr('required');
				$('#register_company_id').removeAttr('required');
				$('#register_company_address').removeAttr('required');
				
				$('#register_company_req').hide();
				$('#register_company_id_req').hide();
				$('#register_company_address_req').hide();	

				$('label[for="register_company"]').hide();
				$('label[for="register_company_id"]').hide();
				$('label[for="register_company_address"]').hide();
				$('.chc').hide();
			}				
		});			
		var form = $( "#order-form" ).validate();
		var faults = $('.validate').filter(function() {return $(this).data('required') && $(this).val() === "";});
		error = 0;
		if (!$('input[name=shipping]:checked', '#order-form').val()) error = 1;
		if (!$('input[name=payment]:checked', '#order-form').val()) error = 1;
		if($('#order-form').valid() == false) {
			if (error == 1) { 
				$("#shippingError").show();
				return $('#order-form').valid();
			} else $("#shippingError").hide();
		}
		
		if(form.valid()) {
			$("#shippingError").hide();
			return true;
		}
		
		return false;
	});		
	
	$("#order-form").validate({

       rules:{

            shipping:{
                required: true,						
            },	
            register_email:{
                required: true,		
                email: true,					
            },				
       },

       messages:{

            shipping:{
                required: '',
            },	
            register_email:{
                required: "This field is required",
				email: "Enter valid email",
            },			
       }
	});

	
	$("#login-form").validate({

       rules:{

            login_email:{
                required: true,		
                email: true,				
            },	

            login_password:{
                required: true,	
                minlength: 4,				
            },				
       },

       messages:{

            login_email:{
                required: "This field is required",
				email: "Enter valid email",
            },

            login_password:{
                required: "This field is required",
				minlength: "Password min legth is 4 simbols",
            },			
       }
	});

	$("#remind-form").validate({

       rules:{

            login_email:{
                required: true,		
                email: true,				
            },		
       },

       messages:{

            login_email:{
                required: "This field is required",
				email: "Enter valid email",
            },
	
       }
	});
	
	$("#register-form").validate({

		
	
       rules:{

            register_email:{
                required: true,		
                email: true,	
				remote: {
				url: "/user-register?action=checkEmail",
				type: "post",
					data: {
						register_email: function() {
							return $( "#register_email" ).val();
						}
					}
				},					
            },	

            register_password:{
                required: true,	
                minlength: 4,					
			},
			
            register_password_confirm:{
                required: true,	
                minlength: 4,	
				remote: {
				url: "/user-register?action=checkPassword",
				type: "post",
					data: {
						password: function() {
							return $("#register_password").val();
						},			
						register_password_confirm: function() {
							return $( "#register_password_confirm" ).val();
						}
					}
				},				
			},			
			},			

       messages:{
	   
			required: "This field is required",

            register_email:{
                required: "This field is required",
				email: "Enter valid email",
				remote: "Email exists",
            },

            register_password:{
                required: "This field is required",
				minlength: "Password min legth is 4 simbols",
            },

            register_password_confirm:{
                required: "This field is required",
				minlength: "Password min legth is 4 simbols",
				remote: "Password do not match",
            },			
       }
	});	

		$('input[name=invoice]', '#order-form').change(function() {
			if ($('input[name=invoice]:checked', '#order-form').val() == 1) {
				$('#register_company').attr('required', 'required');
				$('#register_company_id').attr('required', 'required');
				$('#register_company_address').attr('required', 'required');
				
				$('#register_company_req').show();
				$('#register_company_id_req').show();
				$('#register_company_address_req').show();			
				$('.chc').show();			
			}
			
			if ($('input[name=invoice]:checked', '#order-form').val() == 0) {
				$('#register_company').removeAttr('required');
				$('#register_company_id').removeAttr('required');
				$('#register_company_address').removeAttr('required');
				
				$('#register_company_req').hide();
				$('#register_company_id_req').hide();
				$('#register_company_address_req').hide();	

				$('label[for="register_company"]').hide();
				$('label[for="register_company_id"]').hide();
				$('label[for="register_company_address"]').hide();
				$('.chc').hide();
			}				
		});
		
	$("#profile-form").submit(function(){
	
		if ($('input[name=invoice]:checked', '#profile-form').val() == 1) {
			$('#register_company').attr('required', 'required');
			$('#register_company_id').attr('required', 'required');
			$('#register_company_address').attr('required', 'required');
			
			$('#register_company_req').show();
			$('#register_company_id_req').show();
			$('#register_company_address_req').show();			
		}
		
		if ($('input[name=invoice]:checked', '#profile-form').val() == 0) {
			$('#register_company').removeAttr('required');
			$('#register_company_id').removeAttr('required');
			$('#register_company_address').removeAttr('required');
			
			$('#register_company_req').hide();
			$('#register_company_id_req').hide();
			$('#register_company_address_req').hide();			
		}		
		var form = $( "#profile-form" ).validate();
		var faults = $('.validate').filter(function() {return $(this).data('required') && $(this).val() === "";});

		if($('#profile-form').valid() == false) {
			return $('#profile-form').valid();
		}
		
		if(form.valid()) {
			return true;
		}
		
		return false;
	});	

	$("#profile-form").validate({

		
	
       rules:{

            register_email:{
                required: true,		
                email: true,	
				remote: {
				url: "/user-profile?action=checkEmail",
				type: "post",
					data: {
						register_email: function() {
							return $( "#register_email" ).val();
						}
					}
				},					
            },	

            register_password:{
                required: true,	
                minlength: 4,					
			},
			
            register_password_confirm:{
                required: true,	
                minlength: 4,	
				remote: {
				url: "/user-profile?action=checkPassword",
				type: "post",
					data: {
						password: function() {
							return $("#register_password").val();
						},			
						register_password_confirm: function() {
							return $( "#register_password_confirm" ).val();
						}
					}
				},				
			},			
			},			

       messages:{
	   
			required: "This field is required",

            register_email:{
                required: "This field is required",
				email: "Enter valid email",
				remote: "Email exists",
            },

            register_password:{
                required: "This field is required",
				minlength: "Password min legth is 4 simbols",
            },

            register_password_confirm:{
                required: "This field is required",
				minlength: "Password min legth is 4 simbols",
				remote: "Password do not match",
            },			
       }
	});	
		
	
	$(function() {
		$.fn.autoClear = function () {
			$(this).each(function() {
				$(this).data("autoclearInput", $(this).attr("value"));
				$(this).data("autoclearTextarea", $(this).text());
			});
			
			$(this)
			.bind('focus', function() { 
                if ($(this).attr("value") == $(this).data("autoclearInput")) {
                    $(this).attr("value", "");
                }
				
				if ($(this).text() == $(this).data("autoclearTextarea")) {
					$(this).text("");
				}				
            })
            .bind('blur', function() {
                if ($(this).attr("value") == "") {
                    $(this).attr("value", $(this).data("autoclearInput"));
                }
				
                if ($(this).text() == "") {
                    $(this).text($(this).data("autoclearTextarea"));
                }				
            });
        return $(this);
		}
	});

	$(function() {
		$('.autoclear').autoClear();
	});	
});