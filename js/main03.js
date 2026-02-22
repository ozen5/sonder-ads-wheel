let spinCount = 0;
const TOTAL_SPINS = 3;

function hidemodal01(){
    spinCount = 1;
    $('#modal01').removeClass('visible');
    $('.sweet-overlay').css('display','none');
    $('#spinBG').removeClass('spinAround spinAround2');
    $('#spinBG').addClass('spinAround');
    setTimeout(function () {
        $('#modal02').addClass('visible');
        $('.sweet-overlay').css('display','block');
        setTimeout(function () {
          $('#success02').addClass('animate');
          $('#successtip02').addClass('animateSuccessTip');
          $('#successlong02').addClass('animateSuccessLong');
        }, 500);
    }, 7500);
} 

function hidemodal02(){
    spinCount++;
    $('#modal02').removeClass('visible');
    $('.sweet-overlay').css('display','none');
    
    $('#spinBG').removeClass('spinAround spinAround2');
    
    if (spinCount === 2) {
        $('#spinBG').addClass('spinAround2');
        setTimeout(function () {
            $('#modal03-spin2-content').show();
            $('#modal03-spin3-content').hide();
            $('#btntxt').text('Spin one more time!');
            $('#i5mzwz').attr('onclick', '');
            $('#modal03').addClass('visible');
            $('.sweet-overlay').css('display','block');
            setTimeout(function () {
              $('#success03').addClass('animate');
              $('#successtio03').addClass('animateSuccessTip');
              $('#successlong03').addClass('animateSuccessLong');
            }, 500);
        }, 7700);
    } else if (spinCount === TOTAL_SPINS) {
        $('#spinBG').addClass('spinAround2');
        setTimeout(function () {
            $('#modal03-spin2-content').hide();
            $('#modal03-spin3-content').show();
            $('#btntxt').text('Download');
            $('#i5mzwz').attr('onclick', 'gotoW()');
            $('#modal03').addClass('visible');
            $('.sweet-overlay').css('display','block');
            setTimeout(function () {
              $('#success03').addClass('animate');
              $('#successtio03').addClass('animateSuccessTip');
              $('#successlong03').addClass('animateSuccessLong');
            }, 500);
        }, 7700);
    }
}

function hidemodal03(){
    if (spinCount === 2) {
        spinCount++;
        $('#modal03').removeClass('visible');
        $('.sweet-overlay').css('display','none');
        
        $('#spinBG').removeClass('spinAround spinAround2');
        
        $('#spinBG').addClass('spinAround2');
        setTimeout(function () {
            $('#modal03-spin2-content').hide();
            $('#modal03-spin3-content').show();
            $('#btntxt').text('Download');
            $('#i5mzwz').attr('onclick', 'gotoW()');
            $('#modal03').addClass('visible');
            $('.sweet-overlay').css('display','block');
            setTimeout(function () {
              $('#success03').addClass('animate');
              $('#successtio03').addClass('animateSuccessTip');
              $('#successlong03').addClass('animateSuccessLong');
            }, 500);
        }, 7700);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const body = document.querySelector('body');
    const modalButtonFirst = document.getElementById('modalButtonFirst');
    const modalButtonSecond = document.getElementById('modalButtonSecond');

    function clickListener(event) {
      const target = event.target;

      if (target === modalButtonFirst) {
        hidemodal01();
      }

      if (target === modalButtonSecond) {
        hidemodal02();
      }
      
      if (spinCount === 2 && target && (target.id === 'i5mzwz' || target.id === 'btntxt' || (target.parentElement && target.parentElement.id === 'i5mzwz'))) {
        event.preventDefault();
        event.stopPropagation();
        hidemodal03();
        return false;
      }
    }

    body.addEventListener('click', clickListener);
})

document.addEventListener("DOMContentLoaded", () => {
  const osTypeElement = document.getElementById("typeOS");
  if (!osTypeElement) return;

  const userAgent = navigator.userAgent || navigator.vendor || window.opera;

  if (/android/i.test(userAgent)) {
    osTypeElement.textContent = "Google Play";
  } else if (/iPad|iPhone|iPod/i.test(userAgent) && !window.MSStream) {
    osTypeElement.textContent = "App Store";
  } else {
    osTypeElement.textContent = "App Store";
  }
});
