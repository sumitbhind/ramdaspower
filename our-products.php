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

    <title>Our Product</title>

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
            font-size: 15px;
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

            /* .card-content p {
                font-size: 20px;
            } */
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
            /* box-shadow: 0.3rem 0.4rem 0.4rem rgba(0, 0, 0, 0.4); */
            box-shadow: rgba(100, 100, 111, 0.2) 0px 7px 29px 0px;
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
                        <h1>Our Product </h1>
                        <!-- <span class="line"></span> -->
                        <!-- <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiu tempor incididunt ut
                            labore et dolore magna aliqua.</p> -->
                    </div>
                    <div class="page-breadcrumb-inner">
                        <div class="page-breadcrumb">
                            <div class="breadcrumb-list">
                                <ul>
                                    <li><a href="<?php echo BASE_URL . 'index.php'; ?>">Home</a></li>
                                    <li><a href="#">Our Product</a></li>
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
                            <h3>Ring Main Unit (RMU) / HT Panels</h3>
                            <p>Designed for medium and high-voltage applications, RMUs and HT Panels ensure safe, reliable, and uninterrupted power distribution.</p>
                        </div>
                    </div>
                </div>

                <div class="col-lg-4 col-md-6 mb-4 card-center">
                    <div class="custom-card">

                        <div class="card-content">
                            <h3>Transformers</h3>

                            <p>Transformers are used to step up or step down voltage levels, ensuring efficient power transmission and distribution.</p>
                        </div>
                    </div>
                </div>

                <div class="col-lg-4 col-md-6 mb-4 card-center">
                    <div class="custom-card">

                        <div class="card-content">
                            <h3>Meters</h3>
                            <p>Electrical meters provide accurate measurement of energy consumption, helping in monitoring and efficient energy management.</p>
                        </div>
                    </div>
                </div>

                <div class="col-lg-4 col-md-6 mb-4 card-center">
                    <div class="custom-card">

                        <div class="card-content">
                            <h3>Switchgears</h3>
                            <p>Switchgears are essential for controlling, protecting, and isolating electrical equipment in power systems.</p>
                        </div>
                    </div>
                </div>

                <div class="col-lg-4 col-md-6 mb-4 card-center">
                    <div class="custom-card">

                        <div class="card-content">
                            <h3>Ladder / Perforated Cable Tray</h3>
                            <p>Cable trays provide strong support and organized routing for cables, ensuring safety and easy maintenance.</p>
                        </div>
                    </div>
                </div>

                <div class="col-lg-4 col-md-6 mb-4 card-center">
                    <div class="custom-card">

                        <div class="card-content">
                            <h3>Changeover Switches</h3>
                            <p>Changeover switches enable smooth transition between power sources, ensuring uninterrupted power supply.</p>
                        </div>
                    </div>
                </div>

                <div class="col-lg-4 col-md-6 mb-4 card-center">
                    <div class="custom-card">

                        <div class="card-content">
                            <h3>Power Capacitors</h3>
                            <p>Power capacitors improve power factor, enhance system efficiency, and reduce electricity losses.</p>
                        </div>
                    </div>
                </div>

                <div class="col-lg-4 col-md-6 mb-4 card-center">
                    <div class="custom-card">

                        <div class="card-content">
                            <h3>Voltage Stabilizers</h3>
                            <p>Voltage stabilizers maintain consistent voltage levels, protecting equipment from fluctuations and damage.</p>
                        </div>
                    </div>
                </div>

                <div class="col-lg-4 col-md-6 mb-4 card-center">
                    <div class="custom-card">

                        <div class="card-content">
                            <h3>Cables & Wires</h3>

                            <p>High-quality cables and wires ensure safe and efficient transmission of electrical power.</p>
                        </div>
                    </div>
                </div>

                <div class="col-lg-4 col-md-6 mb-4 card-center">
                    <div class="custom-card">

                        <div class="card-content">
                            <h3>Jointing Kits</h3>
                            <p>Jointing kits are used for secure cable connections, ensuring durability and reliability in electrical systems.</p>
                        </div>
                    </div>
                </div>

                <div class="col-lg-4 col-md-6 mb-4 card-center">
                    <div class="custom-card">

                        <div class="card-content">
                            <h3>Cable Glands & Lugs</h3>
                            <p>Cable glands and lugs provide secure cable termination and proper electrical connectivity.</p>
                        </div>
                    </div>
                </div>

                <div class="col-lg-4 col-md-6 mb-4 card-center">
                    <div class="custom-card">

                        <div class="card-content">
                            <h3>GI / Copper Earthing Sets & Strips</h3>
                            <p>Earthing systems ensure safety by effectively dissipating fault currents into the ground.</p>
                        </div>
                    </div>
                </div>

                <div class="col-lg-4 col-md-6 mb-4 card-center">
                    <div class="custom-card">

                        <div class="card-content">
                            <h3>LED Lighting Fittings</h3>
                            <p>Energy-efficient LED lighting solutions provide long life, low power consumption, and superior illumination</p>
                        </div>
                    </div>
                </div>

                <div class="col-lg-4 col-md-6 mb-4 card-center">
                    <div class="custom-card">

                        <div class="card-content">
                            <h3>Transformer Oil</h3>
                            <p>Transformer oil is used for insulation and cooling, enhancing the performance and lifespan of transformers.</p>
                        </div>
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
                    <a href="we_product_img/1.png" class="glightbox">
                        <img class="gallery-image" src="we_product_img/1.png" alt="Gallery Image">
                    </a>
                </div>

                <div class="gallery-item">
                    <a href="we_product_img/2.png" class="glightbox">
                        <img class="gallery-image" src="we_product_img/2.png">
                    </a>
                </div>

                <div class="gallery-item">
                    <a href="we_product_img/3.png" class="glightbox">
                        <img class="gallery-image" src="we_product_img/3.png">
                    </a>
                </div>

                <div class="gallery-item">
                    <a href="we_product_img/4.png" class="glightbox">
                        <img class="gallery-image" src="we_product_img/4.png">
                    </a>
                </div>

                <div class="gallery-item">
                    <a href="we_product_img/5.png" class="glightbox">
                        <img class="gallery-image" src="we_product_img/5.png">
                    </a>
                </div>

                <div class="gallery-item">
                    <a href="we_product_img/6.png" class="glightbox">
                        <img class="gallery-image" src="we_product_img/6.png">
                    </a>
                </div>

                <div class="gallery-item">
                    <a href="we_product_img/7.png" class="glightbox">
                        <img class="gallery-image" src="we_product_img/7.png">
                    </a>
                </div>

                <div class="gallery-item">
                    <a href="we_product_img/8.png" class="glightbox">
                        <img class="gallery-image" src="we_product_img/8.png">
                    </a>
                </div>

                <div class="gallery-item">
                    <a href="we_product_img/9.png" class="glightbox">
                        <img class="gallery-image" src="we_product_img/9.png">
                    </a>
                </div>

                <div class="gallery-item">
                    <a href="we_product_img/10.png" class="glightbox">
                        <img class="gallery-image" src="we_product_img/10.png">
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