<div class="whatsapp-floating">
    <a href="https://api.whatsapp.com/send?phone=9522952256&amp;text=Hi, I would like to do enquire about your products';"
        target="_blank">
        <img class="cust_whatsapp" src="<?php echo BASE_URL . 'images/whatsapp-icon.png'; ?>" alt="whatsapp">
    </a>
</div>


<!-- jQuery (necessary for Bootstrap's JavaScript plugins) -->
<script src="<?php echo BASE_URL . 'js/jquery-min.js'; ?>"></script>
<script src="<?php echo BASE_URL . 'js/popper.min.js'; ?> "></script>
<script src="<?php echo BASE_URL . 'js/jquery.mainmenu.js'; ?> "></script>
<script src="<?php echo BASE_URL . 'js/plugins.js'; ?> "></script>
<script src="<?php echo BASE_URL . 'js/plugin.js'; ?> "></script>
<script src="<?php echo BASE_URL . 'js/wow.js'; ?> "></script>
<script src="<?php echo BASE_URL . 'js/magnific-popup.min.js'; ?>"></script>
<script src="<?php echo BASE_URL . 'js/custom.js'; ?> "></script>


<script src="https://cdn.jsdelivr.net/npm/glightbox/dist/js/glightbox.min.js"></script>

<script>
    const lightbox = GLightbox({
        selector: '.glightbox'
    });
</script>


<script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>
<script>
    $(document).ready(function() {
        $('.dropdown-submenu a.test').on("click", function(e) {
            $(this).next('ul').toggle();
            e.stopPropagation();
            e.preventDefault();
        });
    });
</script>



<script src="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js"></script>
<script>
    var swiper = new Swiper(".rpiProductSlider", {

        loop: true,
        spaceBetween: 30,

        autoplay: {
            delay: 3000,
            disableOnInteraction: false
        },

        pagination: {
            el: ".swiper-pagination",
            clickable: true
        },

        breakpoints: {

            0: {
                slidesPerView: 1
            },

            576: {
                slidesPerView: 2
            },

            768: {
                slidesPerView: 2
            },

            992: {
                slidesPerView: 3
            },

            1200: {
                slidesPerView: 4
            }

        }

    });
</script>