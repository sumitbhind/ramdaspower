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

    <title>Industrial Automation</title>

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
                        <h1>Industrial Automation</h1>
                        <!-- <span class="line"></span> -->
                        <!-- <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiu tempor incididunt ut
                            labore et dolore magna aliqua.</p> -->
                    </div>
                    <div class="page-breadcrumb-inner">
                        <div class="page-breadcrumb">
                            <div class="breadcrumb-list">
                                <ul>
                                    <li><a href="<?php echo BASE_URL . 'index.php'; ?>">Home</a></li>
                                    <li><a href="#">Industrial Automation</a></li>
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
                            <h3>Process Automation Controller</h3>
                            <!-- <p>
                                Card description content goes here.
                            </p> -->
                            <a href="<?php echo BASE_URL . 'schneider\industrial-automation\process-automation-controller.php'; ?>" class="card-btn">Read More</a>
                        </div>
                    </div>
                </div>

                <div class="col-lg-4 col-md-6 mb-4">
                    <div class="custom-card">

                        <div class="card-content">
                            <h3>Harmony HMI</h3>
                            <!-- <p>
                                Card description content goes here.
                            </p> -->
                            <a href="<?php echo BASE_URL . 'schneider\industrial-automation\harmony-hmi.php'; ?>" class="card-btn">Read More</a>
                        </div>
                    </div>
                </div>

                <div class="col-lg-4 col-md-6 mb-4">
                    <div class="custom-card">

                        <div class="card-content">
                            <h3>Harmony Industrial Panel Computers</h3>
                            <!-- <p>
                                Card description content goes here.
                            </p> -->
                            <a href="<?php echo BASE_URL . 'schneider\industrial-automation\harmony-industrial-panel-computers.php'; ?>" class="card-btn">Read More</a>
                        </div>
                    </div>
                </div>

                <div class="col-lg-4 col-md-6 mb-4">
                    <div class="custom-card">

                        <div class="card-content">
                            <h3>HMI Software</h3>
                            <!-- <p>
                                Card description content goes here.
                            </p> -->
                            <a href="<?php echo BASE_URL . 'schneider\industrial-automation\hmi-software.php'; ?>" class="card-btn">Read More</a>
                        </div>
                    </div>
                </div>

                <div class="col-lg-4 col-md-6 mb-4">
                    <div class="custom-card">

                        <div class="card-content">
                            <h3>Robotics</h3>
                            <!-- <p>
                                Card description content goes here.
                            </p> -->
                            <a href="<?php echo BASE_URL . 'schneider\industrial-automation\robotics.php'; ?>" class="card-btn">Read More</a>
                        </div>
                    </div>
                </div>

                <div class="col-lg-4 col-md-6 mb-4">
                    <div class="custom-card">

                        <div class="card-content">
                            <h3>Motion & Logic Controllers For Industrial Machines</h3>
                            <!-- <p>
                                Card description content goes here.
                            </p> -->
                            <a href="<?php echo BASE_URL . 'schneider\industrial-automation\motion-and-logic-controllers-for-industrial-machines.php'; ?>" class="card-btn">Read More</a>
                        </div>
                    </div>
                </div>

                <div class="col-lg-4 col-md-6 mb-4">
                    <div class="custom-card">

                        <div class="card-content">
                            <h3>Safety Controllers & Modules</h3>
                            <!-- <p>
                                Card description content goes here.
                            </p> -->
                            <a href="<?php echo BASE_URL . 'schneider\industrial-automation\safety-controllers-and-modules.php'; ?>" class="card-btn">Read More</a>
                        </div>
                    </div>
                </div>

                <div class="col-lg-4 col-md-6 mb-4">
                    <div class="custom-card">

                        <div class="card-content">
                            <h3>Motion</h3>
                            <!-- <p>
                                Card description content goes here.
                            </p> -->
                            <a href="<?php echo BASE_URL . 'schneider\industrial-automation\motion.php'; ?>" class="card-btn">Read More</a>
                        </div>
                    </div>
                </div>

                <div class="col-lg-4 col-md-6 mb-4">
                    <div class="custom-card">

                        <div class="card-content">
                            <h3> Controllers For Commercial Machines</h3>
                            <!-- <p>
                                Card description content goes here.
                            </p> -->
                            <a href="<?php echo BASE_URL . 'schneider\industrial-automation\controllers-for-commercial-machines.php'; ?>" class="card-btn">Read More</a>
                        </div>
                    </div>
                </div>

                <div class="col-lg-4 col-md-6 mb-4">
                    <div class="custom-card">

                        <div class="card-content">
                            <h3>Universal Power Supplies</h3>
                            <!-- <p>
                                Card description content goes here.
                            </p> -->
                            <a href="<?php echo BASE_URL . 'schneider\industrial-automation\universal-power-supplies.php'; ?>" class="card-btn">Read More</a>
                        </div>
                    </div>
                </div>

                <div class="col-lg-4 col-md-6 mb-4">
                    <div class="custom-card">

                        <div class="card-content">
                            <h3>Altivar Drives & Soft Starters</h3>
                            <!-- <p>
                                Card description content goes here.
                            </p> -->
                            <a href="<?php echo BASE_URL . 'schneider\industrial-automation\altivar-drives-and-soft-starters.php'; ?>" class="card-btn">Read More</a>
                        </div>
                    </div>
                </div>

                <div class="col-lg-4 col-md-6 mb-4">
                    <div class="custom-card">

                        <div class="card-content">
                            <h3>Altivar Drive Systems</h3>
                            <!-- <p>
                                Card description content goes here.
                            </p> -->
                            <a href="<?php echo BASE_URL . 'schneider\industrial-automation\altivar-drive-systems.php'; ?>" class="card-btn">Read More</a>
                        </div>
                    </div>
                </div>

                <div class="col-lg-4 col-md-6 mb-4">
                    <div class="custom-card">

                        <div class="card-content">
                            <h3>Harmony Pushbuttons, Switches, And Pilot Light</h3>
                            <!-- <p>
                                Card description content goes here.
                            </p> -->
                            <a href="<?php echo BASE_URL . 'schneider\industrial-automation\harmony-pushbuttons-switches-and-pilot-light.php'; ?>" class="card-btn">Read More</a>
                        </div>
                    </div>
                </div>

                <div class="col-lg-4 col-md-6 mb-4">
                    <div class="custom-card">

                        <div class="card-content">
                            <h3>Control Station & Enclosure</h3>
                            <!-- <p>
                                Card description content goes here.
                            </p> -->
                            <a href="<?php echo BASE_URL . 'schneider\industrial-automation\control-station-and-enclosure.php'; ?>" class="card-btn">Read More</a>
                        </div>
                    </div>
                </div>

                <div class="col-lg-4 col-md-6 mb-4">
                    <div class="custom-card">

                        <div class="card-content">
                            <h3>Pendant Control Station</h3>
                            <!-- <p>
                                Card description content goes here.
                            </p> -->
                            <a href="<?php echo BASE_URL . 'schneider\industrial-automation\pendant-control-station.php'; ?>" class="card-btn">Read More</a>
                        </div>
                    </div>
                </div>

                <div class="col-lg-4 col-md-6 mb-4">
                    <div class="custom-card">

                        <div class="card-content">
                            <h3>Electromechanical Relay</h3>
                            <!-- <p>
                                Card description content goes here.
                            </p> -->
                            <a href="<?php echo BASE_URL . 'schneider\industrial-automation\electromechanical-relay.php'; ?>" class="card-btn">Read More</a>
                        </div>
                    </div>
                </div>

                <div class="col-lg-4 col-md-6 mb-4">
                    <div class="custom-card">

                        <div class="card-content">
                            <h3>Timer Relays</h3>
                            <!-- <p>
                                Card description content goes here.
                            </p> -->
                            <a href="<?php echo BASE_URL . 'schneider\industrial-automation\timer-relays.php'; ?>" class="card-btn">Read More</a>
                        </div>
                    </div>
                </div>

                <div class="col-lg-4 col-md-6 mb-4">
                    <div class="custom-card">

                        <div class="card-content">
                            <h3> Line Monitoring Relay</h3>
                            <!-- <p>
                                Card description content goes here.
                            </p> -->
                            <a href="<?php echo BASE_URL . 'schneider\industrial-automation\line-monitoring-relay.php'; ?>" class="card-btn">Read More</a>
                        </div>
                    </div>
                </div>

                <div class="col-lg-4 col-md-6 mb-4">
                    <div class="custom-card">

                        <div class="card-content">
                            <h3>Tower Lights</h3>
                            <!-- <p>
                                Card description content goes here.
                            </p> -->
                            <a href="<?php echo BASE_URL . 'schneider\industrial-automation\tower-lights.php'; ?>" class="card-btn">Read More</a>
                        </div>
                    </div>
                </div>

                <div class="col-lg-4 col-md-6 mb-4">
                    <div class="custom-card">

                        <div class="card-content">
                            <h3>Pro-face By Schneider Electric</h3>
                            <!-- <p>
                                Card description content goes here.
                            </p> -->
                            <a href="<?php echo BASE_URL . 'schneider\industrial-automation\pro-face-by-schneider-electric.php'; ?>" class="card-btn">Read More</a>
                        </div>
                    </div>
                </div>

                <div class="col-lg-4 col-md-6 mb-4">
                    <div class="custom-card">

                        <div class="card-content">
                            <h3>GP6000 Series</h3>
                            <!-- <p>
                                Card description content goes here.
                            </p> -->
                            <a href="<?php echo BASE_URL . 'schneider\industrial-automation\gp6000-series.php'; ?>" class="card-btn">Read More</a>
                        </div>
                    </div>
                </div>


                <div class="col-lg-4 col-md-6 mb-4">
                    <div class="custom-card">

                        <div class="card-content">
                            <h3>PSA6000</h3>
                            <!-- <p>
                                Card description content goes here.
                            </p> -->
                            <a href="<?php echo BASE_URL . 'schneider\industrial-automation\psa6000.php'; ?>" class="card-btn">Read More</a>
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