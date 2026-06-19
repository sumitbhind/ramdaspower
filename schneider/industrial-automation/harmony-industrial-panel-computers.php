<?php include '../../config.php'; ?>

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

    <title>Harmony Industrial Panel Computers</title>

    <style>
        /* .about-text {
            text-align: justify;
            color: #3c3c3c;
        }


        .custom-card {
            width: 320px;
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
        }

        .card-content h3 {
            margin-bottom: 10px;
            font-size: 20px;
            color: #111;
        }

        .card-content p {
            font-size: 14px;
            color: #555;
            margin-bottom: 15px;
        }

        .card-btn {
            display: inline-block;
            padding: 8px 16px;
            background: #FF6A00;
            
            color: #fff;
            text-decoration: none;
            border-radius: 6px;
            font-size: 14px;
        }

        .card-btn:hover {
            background: #e65c00;
        } */
        .product-gap {
            margin-top: 75px;
        }

        .icon-circle {
            width: 45px;
            height: 45px;
            background: #3DAE4C;
            color: #fff;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            margin-right: 12px;
            font-weight: bold;
        }

        .feature-item {
            display: flex;
            align-items: center;
        }

        .app-box {
            background: #f1f1f1;
            padding: 8px 12px;
            border-radius: 6px;
            font-size: 14px;
        }

        .btn-light-orange {
            background-color: #FF6A00;
            /* Light Orange */
            color: #fff;
            border: none;
            border-radius: 6px;
            font-weight: 500;
            transition: 0.3s ease;
        }

        .btn-light-orange:hover {

            /* Slightly Darker on Hover */
            color: #fff;
        }

        .product-box {
            box-shadow: rgba(60, 64, 67, 0.3) 0px 1px 2px 0px, rgba(60, 64, 67, 0.15) 0px 2px 6px 2px;
            padding: 30px;
            border-radius: 10px;
            margin-top: 30px;
            background-color: #ffffff;
        }

        .enquiry-detail-btn {
            border-radius: 10px;
            margin-top: 10px;
        }

        .prismaset {
            font-size: large;
        }

        .fa-circle {
            font-size: xx-small
        }
    </style>

    <?php include ROOT_PATH . '/common/links.php'; ?>



</head>

<body>
    <!-- Pre Loader -->
    <!-- Breadcrumb Wrapper -->
    <?php include  ROOT_PATH . '/common/header.php'; ?>

    <div class="breadcrumb-wrapper"
        style="background-image: url('<?php echo BASE_URL . "images/image-banner/about.png"; ?>');">


        <div class="images-overlay"></div>
        <div class="container">
            <div class="row">
                <div class="col-md-12 ">
                    <div class="page-heading">
                        <h1>Harmony Industrial Panel Computers</h1>
                        <!-- <span class="line"></span> -->
                        <!-- <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiu tempor incididunt ut
                            labore et dolore magna aliqua.</p> -->
                    </div>
                    <div class="page-breadcrumb-inner">
                        <div class="page-breadcrumb">
                            <div class="breadcrumb-list">
                                <ul>
                                    <li><a href="<?php echo BASE_URL . 'index.php'; ?>">Home</a></li>
                                    <li><a href="<?php echo BASE_URL . 'industrial-automation.php'; ?>">Industrial Automation</a></li>
                                    <li> Harmony Industrial Panel Computers</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>



    <section class="py-5 bg-light">
        <div class="container">
            <div class="row product-box ">

                <!-- LEFT IMAGE -->
                <div class="col-md-4 text-center">
                    <img src="<?php echo BASE_URL . 'images\industrial_automation\harmony_industrial_panel_computers\harmony_p6_modular_ipcs.jpg'; ?>" style="border-radius: 10px;" alt="Harmony-P6_Modular_iPCs">
                    <div><a href="<?php echo BASE_URL . 'contact.php'; ?>" class=" btn btn-light-orange px-4 enquiry-detail-btn">
                            Enquire Now
                        </a></div>
                </div>

                <!-- RIGHT CONTENT -->
                <div class="col-md-8">

                    <h2 class="fw-bold border-bottom pb-2">
                        Harmony P6 Modular iPCs
                    </h2>

                    <div class="row mt-3">

                        <!-- LEFT TEXT CONTENT -->
                        <div class="col-md-7">

                            <ul class="ps-3">
                                <li><i class="fas fa-check-circle"></i> Available with 10"W to 22"W displays</li>
                                <li style="display: flex;">
                                    <div><i class="fas fa-check-circle"></i></div>
                                    <div>&nbsp;The Box Module supports Intel ATOM, Celeron, Core i3, i5, and i7 processors</div>
                                </li>
                                <li style="display: flex;">
                                    <div><i class="fas fa-check-circle"></i> </div>
                                    <div>&nbsp;Bundles software license: AVEVA System Platform, EcoStruxure Machine SCADA Expert, EcoStruxure Automation Expert</div>
                                </li>
                            </ul>

                            <h5 class=" mt-4">Application</h5>

                            <div class="row mt-3">

                                <div class="col-6 mb-3">
                                    <div style="display: flex;">
                                        <div><i class="fas fa-check-circle"></i> </div>
                                        <div> &nbsp;CPG</div>
                                    </div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div> <i class="fas fa-check-circle"></i> Oil & Gas</div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> Manufacturing</div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> MMM</div>
                                </div>

                            </div>

                        </div>

                        <!-- RIGHT FEATURE ICONS -->
                        <div class="col-md-5">

                            <div class="feature-item mb-3" style="display:flex;">
                                <div class=" icon-circle">
                                    <i class="fa-solid fa-check"></i>
                                </div>
                                <div>
                                    <strong>Smart Design & Engineering </strong><br>
                                </div>
                            </div>

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong> Workforce Empowerment</strong><br>
                                </div>
                            </div>

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong> Asset Performance</strong><br>
                                </div>
                            </div>

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong> Cybersecurity</strong><br>
                                </div>
                            </div>

                        </div>

                    </div>

                </div>

            </div>

            <div class="row product-box ">

                <!-- LEFT IMAGE -->
                <div class="col-md-4 text-center">
                    <img src="<?php echo BASE_URL . 'images\industrial_automation\harmony_industrial_panel_computers\harmony_bx1.jpg'; ?>" style="border-radius: 10px;" alt="Harmony_BX1">
                    <div><a href="<?php echo BASE_URL . 'contact.php'; ?>" class=" btn btn-light-orange px-4 enquiry-detail-btn">
                            Enquire Now
                        </a></div>
                </div>

                <!-- RIGHT CONTENT -->
                <div class="col-md-8">

                    <h2 class="fw-bold border-bottom pb-2">
                        Harmony BX1
                    </h2>

                    <div class="row mt-3">

                        <!-- LEFT TEXT CONTENT -->
                        <div class="col-md-7">

                            <ul class="ps-3">
                                <li><i class="fas fa-check-circle"></i> Box PC with Processor: ARM Cortex-A53 quad core</li>
                                <li><i class="fas fa-check-circle"></i> OS: Linux Debian 12 with TPM</li>
                                <li style="display: flex;">
                                    <div><i class="fas fa-check-circle"></i></div>
                                    <div>&nbsp;Can use open, interoperable, and portable industrial automation system with IEC 61499</div>
                                </li>
                                <li><i class="fas fa-check-circle"></i> Powered by EcoStruxure Automation Expert</li>
                            </ul>

                            <h5 class=" mt-4">Application</h5>

                            <div class="row mt-3">

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> Manufacturing</div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div style="display: flex;">
                                        <div><i class="fas fa-check-circle"></i> </div>
                                        <div> &nbsp;CPG</div>
                                    </div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> MMM</div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div> <i class="fas fa-check-circle"></i> WWW </div>
                                </div>

                            </div>

                        </div>

                        <!-- RIGHT FEATURE ICONS -->
                        <div class="col-md-5">

                            <div class="feature-item mb-3" style="display:flex;">
                                <div class=" icon-circle">
                                    <i class="fa-solid fa-check"></i>
                                </div>
                                <div>
                                    <strong>Cost effective </strong><br>
                                </div>
                            </div>

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong> Less engineering time</strong><br>
                                </div>
                            </div>

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong> Save 30% time & cost</strong><br>
                                </div>
                            </div>

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong> Control & compute</strong><br>
                                </div>
                            </div>

                        </div>

                    </div>

                </div>

            </div>

            <div class="row product-box ">

                <!-- LEFT IMAGE -->
                <div class="col-md-4 text-center">
                    <img src="<?php echo BASE_URL . 'images\industrial_automation\harmony_industrial_panel_computers\harmony_fp6_displays.jpg'; ?>" style="border-radius: 10px;" alt="Harmony_FP6_Displays">
                    <div><a href="<?php echo BASE_URL . 'contact.php'; ?>" class=" btn btn-light-orange px-4 enquiry-detail-btn">
                            Enquire Now
                        </a></div>
                </div>

                <!-- RIGHT CONTENT -->
                <div class="col-md-8">

                    <h2 class="fw-bold border-bottom pb-2">
                        Harmony FP6 Displays
                    </h2>

                    <div class="row mt-3">

                        <!-- LEFT TEXT CONTENT -->
                        <div class="col-md-7">

                            <ul class="ps-3">
                                <li><i class="fas fa-check-circle"></i> Industrial Flat Panel Monitors are robust monitors</li>
                                <li><i class="fas fa-check-circle"></i> Can be used in conjunction with Harmony P6 Box PCs</li>
                                <li style="display: flex;">
                                    <div><i class="fas fa-check-circle"></i></div>
                                    <div>&nbsp;Screen Sizes from 10.1" W to 21.5"W with P-CAP multi-touch display</div>
                                </li>
                                <li><i class="fas fa-check-circle"></i> Comes with IP66/67 Protection</li>
                            </ul>

                            <h5 class=" mt-4">Application</h5>

                            <div class="row mt-3">

                                <div class="col-6 mb-3">
                                    <div style="display: flex;">
                                        <div><i class="fas fa-check-circle"></i> </div>
                                        <div> &nbsp;CPG</div>
                                    </div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div> <i class="fas fa-check-circle"></i> Oil & Gas</div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> Manufacturing</div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> MMM</div>
                                </div>

                            </div>

                        </div>

                        <!-- RIGHT FEATURE ICONS -->
                        <div class="col-md-5">

                            <div class="feature-item mb-3" style="display:flex;">
                                <div class=" icon-circle">
                                    <i class="fa-solid fa-check"></i>
                                </div>
                                <div>
                                    <strong>Industrial Environments</strong><br>
                                </div>
                            </div>

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong> Multi-touch</strong><br>
                                </div>
                            </div>

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong> Connects with multiple hosts</strong><br>
                                </div>
                            </div>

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