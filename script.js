// js code
// hide and swap pages 
    function hide() {
      login.style.display = "none";
      signup.style.display = "none";
      forgot.style.display = "none";
      welcome.style.display = "none";
    }

    // show pages 
    function showlogin() { hide(); login.style.display = "block"; }
    function showsignup() { hide(); signup.style.display = "block"; }
    function showforgot() { hide(); forgot.style.display = "block"; }
    function showwelcome() { hide(); welcome.style.display = "block"; }

    // login validation 
    loginform.onsubmit = e => {
      e.preventDefault();
      loginemailerr.style.display = loginemail.value == "" ? "block" : "none";
      loginpasserr.style.display = loginpass.value == "" ? "block" : "none";

      if (loginemail.value && loginpass.value) {
        showwelcome();
      }
    };

    // signup validation 
    signupform.onsubmit = e => {
      e.preventDefault();
      firsterr.style.display = firstname.value == "" ? "block" : "none";
      lasterr.style.display = lastname.value == "" ? "block" : "none";
      phoneerr.style.display = phone.value == "" ? "block" : "none";
      signupemailerr.style.display = signupemail.value == "" ? "block" : "none";
      signuppasserr.style.display = signuppass.value == "" ? "block" : "none";
      confirmerr.style.display = signuppass.value !== confirmpass.value ? "block" : "none";

      if (firstname.value && lastname.value && phone.value &&
        signupemail.value && signuppass.value &&
        signuppass.value === confirmpass.value) {
        showwelcome();
      }
    };

    // forgot password validation 
    forgotform.onsubmit = e => {
      e.preventDefault();
      forgotemailerr.style.display = forgotemail.value == "" ? "block" : "none";
      forgotphoneerr.style.display = forgotphone.value == "" ? "block" : "none";
      newpasserr.style.display = newpass.value == "" ? "block" : "none";
      confirmnewerr.style.display = newpass.value !== confirmnewpass.value ? "block" : "none";

      if (forgotemail.value && forgotphone.value &&
        newpass.value && newpass.value === confirmnewpass.value) {
        alert("Password reset successful");
        showlogin();
      }
    };