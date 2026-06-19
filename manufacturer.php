<?php include 'config.php'; ?>

<?php

$page = basename($_SERVER['PHP_SELF'], ".php");

// Define banner images for each page
$banner_images = [
    'power'     => 'images/image-banner/power.png',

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

    <title>Manufacturer</title>

    <style>
        .about-text {
            text-align: justify;
            color: #3c3c3c;
        }


        .custom-card {
            width: 400px;
            border-radius: 12px;
            overflow: hidden;
            background: #ffffff;
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
            transition: 0.3s ease;
        }

        .custom-card:hover {
            transform: translateY(-8px);
            background-color: bisque;
        }

        .custom-card:hover h3,
        .custom-card:hover p {
            color: #000;
        }

        .card-image img {
            width: 100%;
            height: 220px;
            object-fit: cover;
        }

        .card-content {
            padding: 20px;
            text-align: center;
            height: 200px;
        }

        .card-content h3 {
            margin-bottom: 25px;
            font-size: 20px;
            color: #111;
        }

        .card-content p {
            font-size: 14px;
            color: #555;
            margin-bottom: 15px;
        }

        .card-btn {
            width: 150px;
            padding: 8px 16px;
            background: #FF6A00;
            /* change to your brand color */
            color: #fff;
            text-decoration: none;
            border-radius: 6px;
            font-size: 14px;


        }

        .card-btn:hover {
            background: #e65c00;
            color: #fff;

        }


        .hero-text {
            font-size: 20px;
            line-height: 1.9rem;
            font-weight: 600;
            text-align:justify;
            /* font-family: 'Poppins', sans-serif; */
            letter-spacing: 1px;
        }

        .hero-section {
            width: auto;
            margin: 0px 20px;
        }

        @media(min-width: 1400px) {
            .custom-card {
                width: 550px;
            }

            .hero-section {
                width: 1600px;
            }
        }

        @media(max-width: 767px) {
            .hero-section {
                width: auto !important;
                margin: 0px 20px !important;
            }
        }
    </style>

    <!-- gallery Card -->
    <style>
        .gallery {
            display: flex;
            flex-wrap: wrap;
            /* Compensate for excess margin on outer gallery flex items */
            margin: -1rem -1rem;
        }

        .gallery-item {
            /* Minimum width of 24rem and grow to fit available space */
            flex: 1 0 24rem;
            /* Margin value should be half of grid-gap value as margins on flex items don't collapse */
            margin: 1rem;
            box-shadow: 0.3rem 0.4rem 0.4rem rgba(0, 0, 0, 0.4);
            overflow: hidden;
        }

        .gallery-image {
            display: block;
            width: 100%;
            height: 100%;
            object-fit: cover;
            transition: transform 400ms ease-out;
        }

        .gallery-image:hover {
            transform: scale(1.05);
        }



        @supports (display: grid) {
            .gallery {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(24rem, 1fr));
                grid-gap: 2rem;
            }

            .gallery,
            .gallery-item {
                margin: 0;
            }
        }
    </style>

    <?php include ROOT_PATH . '/common/links.php'; ?>



</head>

<body>
    <!-- Pre Loader -->
    <!-- Breadcrumb Wrapper -->
    <?php include  ROOT_PATH . '/common/header.php'; ?>

    <div class="breadcrumb-wrapper" style="background-image: url('images/image-banner/about.png');">

        <div class="images-overlay"></div>
        <div class="container">
            <div class="row">
                <div class="col-md-12">
                    <div class="page-heading">
                        <h1>Manufacturer </h1>
                        <!-- <span class="line"></span> -->
                        <!-- <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiu tempor incididunt ut
                            labore et dolore magna aliqua.</p> -->
                    </div>
                    <div class="page-breadcrumb-inner">
                        <div class="page-breadcrumb">
                            <div class="breadcrumb-list">
                                <ul>
                                    <li><a href="<?php echo BASE_URL . 'index.php'; ?>">Home</a></li>
                                    <li><a href="#">Manufacturer</a></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <!--  header top start  -->

    <section style="background: #f5f7fa;">
        <div class=" hero-section">
            <h5 class="hero-text">
                We provide a comprehensive range of electrical products engineered for performance, safety, and long-term reliability. Our solutions cater to industrial, commercial, and infrastructure sectors with a focus on quality and efficiency.
            </h5>
        </div>
    </section>





    <section>
        <div class="container">
            <div class="row">

                <div class="col-lg-4 col-md-6 mb-4 card-center">
                    <div class="custom-card">

                        <div class="card-content">
                            <h3>Power Control Centre (PCC)</h3>

                            <p>Power Control Centres are designed for efficient distribution and control of electrical power. They ensure smooth operation, centralized control, and protection of electrical systems in industrial and commercial setups.</p>
                        </div>
                    </div>
                </div>

                <div class="col-lg-4 col-md-6 mb-4 card-center">
                    <div class="custom-card">

                        <div class="card-content">
                            <h3>Motor Control Centre (MCC)</h3>

                            <p>Motor Control Centres provide centralized control for multiple motors. They enhance operational efficiency, offer protection, and simplify maintenance in various industrial applications.</p>
                        </div>
                    </div>
                </div>

                <div class="col-lg-4 col-md-6 mb-4 card-center">
                    <div class="custom-card">

                        <div class="card-content">
                            <h3>Lighting Distribution Panels (LDP)</h3>

                            <p>Lighting Distribution Panels are used to distribute power for lighting systems. They ensure safe, organized, and reliable power supply for residential, commercial, and industrial lighting.</p>
                        </div>
                    </div>
                </div>

                <div class="col-lg-4 col-md-6 mb-4 card-center">
                    <div class="custom-card">

                        <div class="card-content">
                            <h3>Power Distribution Panels (PDP)</h3>

                            <p>Power Distribution Panels manage and distribute electrical power to various circuits. They are built for safety, durability, and consistent performance.</p>
                        </div>
                    </div>
                </div>

                <div class="col-lg-4 col-md-6 mb-4 card-center">
                    <div class="custom-card">

                        <div class="card-content">
                            <h3>DG Synchronization Panels</h3>

                            <p>DG Synchronization Panels are used to synchronize multiple diesel generators, ensuring uninterrupted power supply and efficient load sharing.</p>
                        </div>
                    </div>
                </div>

                <div class="col-lg-4 col-md-6 mb-4 card-center">
                    <div class="custom-card">

                        <div class="card-content">
                            <h3>VFD Panels</h3>

                            <p>Variable Frequency Drive (VFD) Panels control motor speed and torque, helping reduce energy consumption and improve process efficiency.</p>
                        </div>
                    </div>
                </div>

                <div class="col-lg-4 col-md-6 mb-4 card-center">
                    <div class="custom-card">

                        <div class="card-content">
                            <h3>APFC Panels</h3>

                            <p>Automatic Power Factor Control Panels improve power factor, reduce electricity costs, and enhance the efficiency of electrical systems</p>
                        </div>
                    </div>
                </div>

                <div class="col-lg-4 col-md-6 mb-4 card-center">
                    <div class="custom-card">

                        <div class="card-content">
                            <h3>PLC Based Power Panels</h3>

                            <p>PLC-Based Panels provide automation and intelligent control of industrial processes, ensuring precision, flexibility, and reliability.</p>
                        </div>
                    </div>
                </div>

                <div class="col-lg-4 col-md-6 mb-4 card-center">
                    <div class="custom-card">

                        <div class="card-content">
                            <h3>Bus Ducts</h3>

                            <p>Bus Ducts are used for safe and efficient power distribution. They are compact, reliable, and ideal for carrying high current loads with minimal losses.</p>
                        </div>
                    </div>
                </div>

            </div>


        </div>

    </section>


    <section>
        <div class="container">

            <div class="gallery">

                <div class="gallery-item">
                    <a href="we_manufacture_img/1.jpg" class="glightbox">
                        <img class="gallery-image" src="we_manufacture_img/1.jpg">
                    </a>
                </div>

                <div class="gallery-item">
                    <a href="we_manufacture_img/2.jpg" class="glightbox">
                        <img class="gallery-image" src="we_manufacture_img/2.jpg">
                    </a>
                </div>

                <div class="gallery-item">
                    <a href="we_manufacture_img/3.jpg" class="glightbox">
                        <img class="gallery-image" src="we_manufacture_img/3.jpg">
                    </a>
                </div>

                <div class="gallery-item">
                    <a href="we_manufacture_img/4.jpg" class="glightbox">
                        <img class="gallery-image" src="we_manufacture_img/4.jpg">
                    </a>
                </div>

                <div class="gallery-item">
                    <a href="we_manufacture_img/5.jpg" class="glightbox">
                        <img class="gallery-image" src="we_manufacture_img/5.jpg">
                    </a>
                </div>

                <div class="gallery-item">
                    <a href="we_manufacture_img/6.jpg" class="glightbox">
                        <img class="gallery-image" src="we_manufacture_img/6.jpg">
                    </a>
                </div>

                <div class="gallery-item">
                    <a href="we_manufacture_img/7.jpg" class="glightbox">
                        <img class="gallery-image" src="we_manufacture_img/7.jpg">
                    </a>
                </div>

                <div class="gallery-item">
                    <a href="we_manufacture_img/8.jpg" class="glightbox">
                        <img class="gallery-image" src="we_manufacture_img/8.jpg">
                    </a>
                </div>

                <div class="gallery-item">
                    <a href="we_manufacture_img/9.jpg" class="glightbox">
                        <img class="gallery-image" src="we_manufacture_img/9.jpg">
                    </a>
                </div>

                <div class="gallery-item">
                    <a href="we_manufacture_img/10.jpg" class="glightbox">
                        <img class="gallery-image" src="we_manufacture_img/10.jpg">
                    </a>
                </div>

                <div class="gallery-item">
                    <a href="we_manufacture_img/11.jpg" class="glightbox">
                        <img class="gallery-image" src="we_manufacture_img/11.jpg">
                    </a>
                </div>

            </div>

        </div>
    </section>


    <?php include  ROOT_PATH . '/common/footer.php'; ?>
    <!-- Footer Wrapper End -->



    <?php include  ROOT_PATH . '/common/scripts.php'; ?>

</body>

</html>