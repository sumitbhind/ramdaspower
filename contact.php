<?php include 'config.php'; ?>

<?php
// Define the base URL of your site (make sure it ends with a slash)

$page = basename($_SERVER['PHP_SELF'], ".php");

// Define banner images for each page
$banner_images = [

    'contact'   => 'images/image-banner/contact-us.png'
];

// Use default banner if page is not listed
$banner_image = isset($banner_images[$page]) ? $banner_images[$page] : 'images/image-banner/default-banner.png';

?>


<!DOCTYPE html>
<html lang="en">


<head>
    <meta charset="utf-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <title>Contact Us | Ramdas Power Innovations, Indore</title>
    <meta name="description" content="Get in touch with Ramdas Power Innovations (RPI) Indore for genuine Schneider Electric LV Switchgear products, sales, pricing, and professional technical guidance.">
    <meta name="keywords" content="Contact Ramdas Power Innovations, RPI contact number, Dewas Naka Indore, Schneider distributor contact, electrical enquiry Indore">

    <?php include ROOT_PATH . '/common/links.php'; ?>

</head>

<body>
    <!-- Pre Loader -->

    <!--  header top start  -->
    <?php include  ROOT_PATH . '/common/header.php'; ?>

    <!-- Breadcrumb Wrapper -->
    <div class="breadcrumb-wrapper" style="background-image: url('<?php echo BASE_URL . $banner_image; ?>');">
        <div class="images-overlay"></div>
        <div class="container">
            <div class="row">
                <div class="col-md-12">
                    <div class="page-heading">
                        <h1>Contact Us</h1>
                    </div>
                    <div class="page-breadcrumb-inner">
                        <div class="page-breadcrumb">
                            <div class="breadcrumb-list">
                                <ul>
                                    <li><a href="<?php echo BASE_URL . 'index.php'; ?>">Home</a></li>
                                    <li><a href="#">Contact Us</a></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>


    <section class="contact-address-area">
        <div class="container" style="display: flex; justify-content: space-between; flex-wrap: wrap; gap: 20px; margin-bottom: 50px;">

            <!-- Address -->
            <div class="contact-box" style="flex: 1; min-width: 250px; background: #fff; padding: 30px; border-radius: 10px; box-shadow: 0 5px 15px rgba(0,0,0,0.1); text-align: center;">
                <i class="fa fa-map-marker" style="font-size: 30px; color: #ff6600; margin-bottom: 15px;"></i>
                <h3 style="margin-bottom: 10px; color: #333;">Address</h3>
                <p style="color: #555; line-height: 1.6;">54/2/16 & 54/2/18, Siddharth Farms, Lasudia Mori, Dewas Naka, Indore 452010</p>
            </div>

            <!-- Phone -->
            <div class="contact-box" style="flex: 1; min-width: 250px; background: #fff; padding: 30px; border-radius: 10px; box-shadow: 0 5px 15px rgba(0,0,0,0.1); text-align: center;">
                <i class="fa fa-phone" style="font-size: 30px; color: #ff6600; margin-bottom: 15px;"></i>
                <h3 style="margin-bottom: 10px; color: #333;">Phone</h3>
                <p style="color: #555; line-height: 1.6;"><a href="tel:+919522952267" style="color:#555; text-decoration:none;">+91 95229 52267</a></p>
            </div>

            <!-- Email -->
            <div class="contact-box" style="flex: 1; min-width: 250px; background: #fff; padding: 30px; border-radius: 10px; box-shadow: 0 5px 15px rgba(0,0,0,0.1); text-align: center;">
                <i class="fa fa-envelope" style="font-size: 30px; color: #ff6600; margin-bottom: 15px;"></i>
                <h3 style="margin-bottom: 10px; color: #333;">Email</h3>
                <p style="color: #555; line-height: 1.6;"><a href="mailto:info@ramdaspower.com" style="color:#555; text-decoration:none;">info@ramdaspower.com</a></p>
            </div>

        </div>
    </section>

    <!-- About Us area -->
    <section class="inner-page-wrapper contact-us-wrapper">


        <div class="container">
            <div class="row">
                <div class="col-xl-12 col-lg-12 col-md-12 col-sm-12">
                    <div class="contact-form">
                        <form id="contact-form" name="contact_form" class="default-form" method="POST">

                            <div id="form-message"></div>

                            <div class="row">
                                <div class="col-md-6">
                                    <div class="input-box">
                                        <input type="text" id="name" placeholder="Your Name">
                                        <div class="icon"><i class="fa fa-user"></i></div>
                                    </div>
                                </div>

                                <div class="col-md-6">
                                    <div class="input-box">
                                        <input type="email" id="email" placeholder="Email Address">
                                        <div class="icon"><i class="fa fa-envelope"></i></div>
                                    </div>
                                </div>
                            </div>

                            <div class="row">
                                <div class="col-md-6">
                                    <div class="input-box">
                                        <input type="text" id="phone" placeholder="Phone">
                                        <div class="icon"><i class="fa fa-phone"></i></div>
                                    </div>
                                </div>

                                <div class="col-md-6">
                                    <div class="input-box">
                                        <input type="text" id="company_name" placeholder="Company Name">
                                        <div class="icon"><i class="fa fa-file-text"></i></div>
                                    </div>
                                </div>
                            </div>

                            <div class="row">
                                <div class="col-md-12">
                                    <div class="input-box">
                                        <textarea id="message" placeholder="Your Message.."></textarea>
                                        <div class="icon"><i class="fa fa-comment"></i></div>
                                    </div>
                                </div>
                            </div>

                            <div id="submit-button" class="button-box">
                                <button class="ramdas-btn" type="submit">
                                    Submit
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>

    </section>
    <!-- Google Map Start -->
    <div class="google-map">
        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3678.5448685303077!2d75.90596457435993!3d22.782265825254935!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39631da62f44dfe1%3A0xb76224f845182eed!2sSiddharth%20Farms!5e0!3m2!1sen!2sin!4v1769062557226!5m2!1sen!2sin" width="600" height="650" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
    </div>
    <!-- CTA Wrapper Start -->




    <?php include  ROOT_PATH . '/common/footer.php'; ?>
    <!-- Footer Wrapper End -->


    <?php include  ROOT_PATH . '/common/scripts.php'; ?>

</body>


</html>