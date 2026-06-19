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

    <title>Power Products</title>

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
        }

        .card-image img {
            width: 100%;
            height: 220px;
            object-fit: cover;
        }

        .card-content {
            padding: 20px;
            text-align: center;
            height: 125px;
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
                        <h1>Power Products </h1>
                        <!-- <span class="line"></span> -->
                        <!-- <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiu tempor incididunt ut
                            labore et dolore magna aliqua.</p> -->
                    </div>
                    <div class="page-breadcrumb-inner">
                        <div class="page-breadcrumb">
                            <div class="breadcrumb-list">
                                <ul>
                                    <li><a href="<?php echo BASE_URL . 'index.php'; ?>">Home</a></li>
                                    <li><a href="#">Power Products</a></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <!--  header top start  -->


    <section>
        <div class="container">
            <div class="row">

                <div class="col-lg-4 col-md-6 mb-4">
                    <div class="custom-card">

                        <div class="card-content">
                            <h3>Blokset</h3>
                            <!-- <p>
                                Card description content goes here.
                            </p> -->
                            <a href="<?php echo BASE_URL . 'schneider/power-products/blokset.php'; ?>" class="card-btn">Read More</a>
                        </div>
                    </div>
                </div>

                <div class="col-lg-4 col-md-6 mb-4">
                    <div class="custom-card">

                        <div class="card-content">
                            <h3>Prismaset Series</h3>
                            <!-- <p>
                                Card description content goes here.
                            </p> -->
                            <a href="<?php echo BASE_URL . 'schneider/power-products/prismaset-series.php'; ?>" class="card-btn">Read More</a>
                        </div>
                    </div>
                </div>

                <div class="col-lg-4 col-md-6 mb-4">
                    <div class="custom-card">

                        <div class="card-content">
                            <h3>Air Circuit Breaker</h3>
                            <!-- <p>
                                Card description content goes here.
                            </p> -->
                            <a href="<?php echo BASE_URL . 'schneider/power-products/air-circuit-breaker.php'; ?>" class="card-btn">Read More</a>
                        </div>
                    </div>
                </div>

                <div class="col-lg-4 col-md-6 mb-4">
                    <div class="custom-card">

                        <div class="card-content">
                            <h3>Moulded Case Circuit Breakers</h3>
                            <!-- <p>
                                Card description content goes here.
                            </p> -->
                            <a href="<?php echo BASE_URL . 'schneider/power-products/moulded-case-circuit-breakers.php'; ?>" class="card-btn">Read More</a>
                        </div>
                    </div>
                </div>

                <div class="col-lg-4 col-md-6 mb-4">
                    <div class="custom-card">

                        <div class="card-content">
                            <h3>Bus Bar Trunking</h3>
                            <!-- <p>
                                Card description content goes here.
                            </p> -->
                            <a href="<?php echo BASE_URL . 'schneider/power-products/bus-bar-trunking.php'; ?>" class="card-btn">Read More</a>
                        </div>
                    </div>
                </div>

                <div class="col-lg-4 col-md-6 mb-4">
                    <div class="custom-card">

                        <div class="card-content">
                            <h3>Contactors</h3>
                            <!-- <p>
                                Card description content goes here.
                            </p> -->
                            <a href="<?php echo BASE_URL . 'schneider/power-products/contactors.php'; ?>" class="card-btn">Read More</a>
                        </div>
                    </div>
                </div>

                <div class="col-lg-4 col-md-6 mb-4">
                    <div class="custom-card">

                        <div class="card-content">
                            <h3>Medium Voltage Components</h3>
                            <!-- <p>
                                Card description content goes here.
                            </p> -->
                            <a href="<?php echo BASE_URL . 'schneider/power-products/medium-voltage-components.php'; ?>" class="card-btn">Read More</a>
                        </div>
                    </div>
                </div>

                <div class="col-lg-4 col-md-6 mb-4">
                    <div class="custom-card">

                        <div class="card-content">
                            <h3>Digital Offering - Sensors</h3>
                            <!-- <p>
                                Card description content goes here.
                            </p> -->
                            <a href="<?php echo BASE_URL . 'schneider/power-products/digital-offering-sensors.php'; ?>" class="card-btn">Read More</a>
                        </div>
                    </div>
                </div>

            </div>


        </div>

    </section>





    <?php include  ROOT_PATH . '/common/footer.php'; ?>
    <!-- Footer Wrapper End -->



    <?php include  ROOT_PATH . '/common/scripts.php'; ?>

</body>

</html>