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

    <title>Critical Power And Cooling</title>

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
                        <h1>Critical Power And Cooling </h1>
                        <!-- <span class="line"></span> -->
                        <!-- <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiu tempor incididunt ut
                            labore et dolore magna aliqua.</p> -->
                    </div>
                    <div class="page-breadcrumb-inner">
                        <div class="page-breadcrumb">
                            <div class="breadcrumb-list">
                                <ul>
                                    <li><a href="<?php echo BASE_URL . 'index.php'; ?>">Home</a></li>
                                    <li><a href="#">Critical Power And Cooling</a></li>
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
                            <h3>Smart Ups</h3>
                            <!-- <p>
                                Card description content goes here.
                            </p> -->
                            <a href="<?php echo BASE_URL . 'schneider/critical-power-and-cooling/smart-ups.php'; ?>" class="card-btn">Read More</a>
                        </div>
                    </div>
                </div>

                <div class="col-lg-4 col-md-6 mb-4">
                    <div class="custom-card">

                        <div class="card-content">
                            <h3>Smart Ups Modular</h3>
                            <!-- <p>
                                Card description content goes here.
                            </p> -->
                            <a href="<?php echo BASE_URL . 'schneider/critical-power-and-cooling/smart-ups-modular.php'; ?>" class="card-btn">Read More</a>
                        </div>
                    </div>
                </div>

                <div class="col-lg-4 col-md-6 mb-4">
                    <div class="custom-card">

                        <div class="card-content">
                            <h3>Back Ups</h3>
                            <!-- <p>
                                Card description content goes here.
                            </p> -->
                            <a href="<?php echo BASE_URL . 'schneider/critical-power-and-cooling/back-ups.php'; ?>" class="card-btn">Read More</a>
                        </div>
                    </div>
                </div>

                <div class="col-lg-4 col-md-6 mb-4">
                    <div class="custom-card">

                        <div class="card-content">
                            <h3>3 Phase Ups</h3>
                            <!-- <p>
                                Card description content goes here.
                            </p> -->
                            <a href="<?php echo BASE_URL . 'schneider/critical-power-and-cooling/3-phase-ups.php'; ?>" class="card-btn">Read More</a>
                        </div>
                    </div>
                </div>

                <div class="col-lg-4 col-md-6 mb-4">
                    <div class="custom-card">

                        <div class="card-content">
                            <h3>IT Racks</h3>
                            <!-- <p>
                                Card description content goes here.
                            </p> -->
                            <a href="<?php echo BASE_URL . 'schneider/critical-power-and-cooling/it-racks.php'; ?>" class="card-btn">Read More</a>
                        </div>
                    </div>
                </div>

                <div class="col-lg-4 col-md-6 mb-4">
                    <div class="custom-card">

                        <div class="card-content">
                            <h3>PDU</h3>
                            <!-- <p>
                                Card description content goes here.
                            </p> -->
                            <a href="<?php echo BASE_URL . 'schneider/critical-power-and-cooling/pdu.php'; ?>" class="card-btn">Read More</a>
                        </div>
                    </div>
                </div>

                <div class="col-lg-4 col-md-6 mb-4">
                    <div class="custom-card">

                        <div class="card-content">
                            <h3>CDU</h3>
                            <!-- <p>
                                Card description content goes here.
                            </p> -->
                            <a href="<?php echo BASE_URL . 'schneider/critical-power-and-cooling/cdu.php'; ?>" class="card-btn">Read More</a>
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