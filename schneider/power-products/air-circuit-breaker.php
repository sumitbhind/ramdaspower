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

    <title>Air Circuit Breaker</title>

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
                        <h1>Air Circuit Breaker</h1>
                        <!-- <span class="line"></span> -->
                        <!-- <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiu tempor incididunt ut
                            labore et dolore magna aliqua.</p> -->
                    </div>
                    <div class="page-breadcrumb-inner">
                        <div class="page-breadcrumb">
                            <div class="breadcrumb-list">
                                <ul>
                                    <li><a href="<?php echo BASE_URL . 'index.php'; ?>">Home</a></li>
                                    <li><a href="<?php echo BASE_URL . 'power-products.php'; ?>">Power Products</a></li>
                                    <li> Air Circuit Breaker</li>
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
                    <img src="<?php echo BASE_URL . 'images/power_products/air_circuit_breaker/masterpact_mtz_with_micrologic_active.jpg'; ?>" style="border-radius: 10px; width:199px; height:198px;" alt="BlokSeT">
                    <div><a href="<?php echo BASE_URL . 'contact.php'; ?>" class=" btn btn-light-orange px-4 enquiry-detail-btn">
                            Enquire Now
                        </a></div>
                </div>

                <!-- RIGHT CONTENT -->
                <div class="col-md-8">

                    <h2 class="fw-bold border-bottom pb-2">
                        MasterPacT MTZ with Micrologic Active <br>
                    </h2>

                    <div class="row mt-3">

                        <!-- LEFT TEXT CONTENT -->
                        <div class="col-md-7">

                            <ul class="ps-3">
                                <li style="display: flex;">
                                    <div><i class="fas fa-check-circle"></i></div>
                                    <div>&nbsp;Future ready circuit breakers delivering vital, real time information</div>
                                </li>
                                <li><i class="fas fa-check-circle"></i> lcs = lcu = lcw =66kA for 1sec at 433V AC</li>
                                <li><i class="fas fa-check-circle"></i> Breaktime less than 25ms</li>
                                <li style="display: flex;">
                                    <div><i class="fas fa-check-circle"></i></div>
                                    <div>&nbsp;Native ERMS (Energy Reduction Maintenance Schedule) for safety of Personnel against Arc Flash</div>
                                </li>
                                <li style="display: flex;">
                                    <div><i class="fas fa-check-circle"></i></div>
                                    <div>&nbsp;Communications: Bluetooth, Zigbee, NFC, USB, Ethernet for Asset Management and Operations</div>
                                </li>
                                <li style="display: flex;">
                                    <div><i class="fas fa-check-circle"></i></div>
                                    <div>&nbsp;elFE provides native ethernet connectivity on providing a single Ethernet access point through dual ethernet port.</div>
                                </li>
                            </ul>

                            <h5 class=" mt-4">Application</h5>

                            <div class="row mt-3">

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> Commercial Buildings</div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div> <i class="fas fa-check-circle"></i> Data Centers</div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> Infrastructure Projects</div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> Hotels</div>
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
                                    <strong>Capacity:</strong><br>
                                    Rated upto 6300A
                                </div>
                            </div>

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong>Safe:</strong>
                                    Color changing Display<br>for Breaker Health Indications
                                </div>
                            </div>

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong>Intuitive:</strong><br>
                                    App-Interactive App for Breaker<br> Monitoring,Health Indications <br>(Predictive Alarms),Metering <br>and Control
                                </div>
                            </div>

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong>Certification:</strong><br>
                                    IEC 60947, RoHS ISO 9001
                                </div>
                            </div>

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong>Digital</strong>
                                </div>
                            </div>

                        </div>

                    </div>

                </div>

            </div>

            <div class="row product-box ">

                <!-- LEFT IMAGE -->
                <div class="col-md-4 text-center">
                    <img src="<?php echo BASE_URL . 'images/power_products/air_circuit_breaker/easypact_nw.jpg'; ?>" style="border-radius: 10px;" alt="BlokSeT">
                    <div><a href="<?php echo BASE_URL . 'contact.php'; ?>" class=" btn btn-light-orange px-4 enquiry-detail-btn">
                            Enquire Now
                        </a></div>
                </div>

                <!-- RIGHT CONTENT -->
                <div class="col-md-8">

                    <h2 class="fw-bold border-bottom pb-2">
                        EasyPact NW
                    </h2>

                    <div class="row mt-3">

                        <!-- LEFT TEXT CONTENT -->
                        <div class="col-md-7">

                            <ul class="ps-3">
                                <li style="display: flex;">
                                    <div><i class="fas fa-check-circle"></i></div>
                                    <div>&nbsp;Breaking capacity: 50kA & 66kA</div>
                                </li>
                                <li><i class="fas fa-check-circle"></i> Suitable for 690V applications</li>
                                <li><i class="fas fa-check-circle"></i> Embedded EasyCom for communication</li>
                                <li style="display: flex;">
                                    <div><i class="fas fa-check-circle"></i></div>
                                    <div>&nbsp;Trip history & Event recording</div>
                                </li>
                            </ul>

                            <h5 class=" mt-4">Application</h5>

                            <div class="row mt-3">

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> Commercial Buildings</div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div> <i class="fas fa-check-circle"></i> Industry </div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> Residential</div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> Hotels</div>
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
                                    <strong>Easy Installation</strong><br>
                                    Dual frame sizes
                                </div>
                            </div>

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong>Intuitive</strong><br>
                                    Clear status display with <br>instant breaker health visibility
                                </div>
                            </div>

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong>Certification:</strong><br>
                                    IEC 60947, RoHS, ISO 9001
                                </div>
                            </div>

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong>Connectivity:</strong>BCM enables <br>enhancing intelligence and <br>connectivity
                                </div>
                            </div>

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong>Digital</strong>
                                </div>
                            </div>

                        </div>

                    </div>

                </div>

            </div>

            <div class="row product-box ">

                <!-- LEFT IMAGE -->
                <div class="col-md-4 text-center">
                    <img src="<?php echo BASE_URL . 'images/power_products/air_circuit_breaker/mvst3.jpg'; ?>" style="border-radius: 10px;" alt="BlokSeT">
                    <div><a href="<?php echo BASE_URL . 'contact.php'; ?>" class=" btn btn-light-orange px-4 enquiry-detail-btn">
                            Enquire Now
                        </a></div>
                </div>

                <!-- RIGHT CONTENT -->
                <div class="col-md-8">

                    <h2 class="fw-bold border-bottom pb-2">
                        MVST3
                    </h2>

                    <div class="row mt-3">

                        <!-- LEFT TEXT CONTENT -->
                        <div class="col-md-7">

                            <ul class="ps-3">
                                <li style="display: flex;">
                                    <div><i class="fas fa-check-circle"></i></div>
                                    <div>&nbsp;Achieve high breaking capacity with high voltage</div>
                                </li>
                                <li><i class="fas fa-check-circle"></i> Single frame size from 800A to 4000A for 1140VAC applications</li>
                            </ul>

                            <h5 class=" mt-4">Application</h5>

                            <div class="row mt-3">

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> Wind</div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div> <i class="fas fa-check-circle"></i> Solar </div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> BESS</div>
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
                                    <strong>Selectivity</strong><br>
                                    lcs=100%, lcu=lcw 1s=66kA
                                </div>
                            </div>

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong>Durable</strong><br>
                                    Up to 25,000 mechanical & <br> 1,500 electrical cycles
                                </div>
                            </div>

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong>Certified:</strong><br>
                                    RoHS & REACh compliant,<br> IEC 60947-2
                                </div>
                            </div>

                        </div>

                    </div>

                </div>

            </div>

            <div class="row product-box ">

                <!-- LEFT IMAGE -->
                <div class="col-md-4 text-center">
                    <img src="<?php echo BASE_URL . 'images/power_products/air_circuit_breaker/mvs_da1.jpg'; ?> " style="border-radius: 10px;" alt=" BlokSeT">
                    <div><a href="<?php echo BASE_URL . 'contact.php'; ?>" class=" btn btn-light-orange px-4 enquiry-detail-btn">
                            Enquire Now
                        </a></div>
                </div>

                <!-- RIGHT CONTENT -->
                <div class="col-md-8">

                    <h2 class="fw-bold border-bottom pb-2">
                        MVS DA1
                    </h2>

                    <div class="row mt-3">

                        <!-- LEFT TEXT CONTENT -->
                        <div class="col-md-7">

                            <ul class="ps-3">
                                <li style="display: flex;">
                                    <div><i class="fas fa-check-circle"></i></div>
                                    <div>&nbsp;Covers ratings from 1600A to 4000A for 1500 VDC applications at 1 OOKA.</div>
                                </li>
                                <li><i class="fas fa-check-circle"></i> Innovative DC arc technology, ensure the reliability.</li>
                            </ul>

                            <h5 class=" mt-4">Application</h5>

                            <div class="row mt-3">

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> Wind</div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div> <i class="fas fa-check-circle"></i> Solar </div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> BESS</div>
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
                                    <strong>Compact</strong><br>
                                    Single frame size design
                                </div>
                            </div>

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong>Certification:</strong><br>
                                    IEC 60947-3 UL 489-PV2 (up to 3200A)
                                </div>
                            </div>

                        </div>

                    </div>

                </div>

            </div>

            <div class="row product-box ">

                <!-- LEFT IMAGE -->
                <div class="col-md-4 text-center">
                    <img src="<?php echo BASE_URL . 'images/power_products/air_circuit_breaker/asco_s7000_ul_iec_mvats.jpg'; ?>" style="border-radius: 10px;" alt="BlokSeT">
                    <div><a href="<?php echo BASE_URL . 'contact.php'; ?>" class=" btn btn-light-orange px-4 enquiry-detail-btn">
                            Enquire Now
                        </a></div>
                </div>

                <!-- RIGHT CONTENT -->
                <div class="col-md-8">

                    <h2 class="fw-bold border-bottom pb-2">
                        ASCO S7000 UL/IEC MVATS
                    </h2>

                    <div class="row mt-3">

                        <!-- LEFT TEXT CONTENT -->
                        <div class="col-md-7">

                            <ul class="ps-3">
                                <li style="display: flex;">
                                    <div><i class="fas fa-check-circle"></i></div>
                                    <div>&nbsp;Automatic MV Transfer Switch ensures seamless power source transfer for uninterrupted operations.</div>
                                </li>
                                <li><i class="fas fa-check-circle"></i> Smart controls enable easy integration with modern power management systems</li>
                            </ul>

                            <h5 class=" mt-4">Application</h5>

                            <div class="row mt-3">

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> Data Centre</div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div> <i class="fas fa-check-circle"></i> Healthcare </div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> Infrastructure</div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> Commercial Buildings</div>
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
                                    <strong>Versatile:</strong><br>
                                    5-17.5 kV, up to 3000A <br>
                                    with customizable relay settings
                                </div>
                            </div>

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong>Durable:</strong><br>
                                    Design with multiple <br>
                                    transition modes & metering

                                </div>
                            </div>

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong>Connectivity:</strong><br>
                                    Ethernet
                                </div>
                            </div>

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong>Certification:</strong><br>
                                    IEC/UL compliant,<br>
                                    AFLR 31.5 kA for <br>
                                    global standards
                                </div>
                            </div>

                        </div>

                    </div>

                </div>

            </div>

            <div class="row product-box ">

                <!-- LEFT IMAGE -->
                <div class="col-md-4 text-center">
                    <img src="<?php echo BASE_URL . 'images/power_products/air_circuit_breaker/asco_s7000_lvats.jpg'; ?> " style="border-radius: 10px;" alt=" BlokSeT">
                    <div><a href="<?php echo BASE_URL . 'contact.php'; ?>" class=" btn btn-light-orange px-4 enquiry-detail-btn">
                            Enquire Now
                        </a></div>
                </div>

                <!-- RIGHT CONTENT -->
                <div class="col-md-8">

                    <h2 class="fw-bold border-bottom pb-2">
                        ASCO S7000 LVATS
                    </h2>

                    <div class="row mt-3">

                        <!-- LEFT TEXT CONTENT -->
                        <div class="col-md-7">

                            <ul class="ps-3">
                                <li style="display: flex;">
                                    <div><i class="fas fa-check-circle"></i></div>
                                    <div>&nbsp;Fast load transfer via solenoid mechanism up to 4000A</div>
                                </li>
                                <li style="display: flex;">
                                    <div><i class="fas fa-check-circle"></i></div>
                                    <div>&nbsp;Advanced monitoring, logging, and flexibility; true double throw,overlapping natural deisgn as a separate point; remove: supports motors, UPS, drives, microprocessors.</div>
                                </li>

                                <li style="display: flex;">
                                    <div><i class="fas fa-check-circle"></i> </div>
                                    <div>&nbsp;In Phase Monitoring; Programmable Group 5 controller with LCD and keypad</div>
                                </li>
                                <li><i class="fas fa-check-circle"></i> Supports motors UPS drives, microprocessors
                                </li>
                            </ul>

                            <h5 class=" mt-4">Application</h5>

                            <div class="row mt-3">

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> Data Centre</div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div> <i class="fas fa-check-circle"></i> Healthcare </div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> Infrastructure</div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> Urban Transportation</div>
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
                                    <strong>Reliable:</strong><br>
                                    High capacity with <br>uninterrupted safe operations
                                </div>
                            </div>

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong>Connected:</strong><br>
                                    Digital monitoring & smart <br>integration
                                </div>
                            </div>

                            <div class="feature-item mb-3" style="display:flex;">
                                <div class=" icon-circle">
                                    <i class="fa-solid fa-check"></i>
                                </div>
                                <div>
                                    <strong>Versatile:</strong><br>
                                    User-friendly, ideal for motors &<br> UPS applications
                                </div>
                            </div>

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong>Certification:</strong><br>
                                    IEC 60947-6-1
                                </div>
                            </div>

                        </div>

                    </div>

                </div>

            </div>

            <div class="row product-box ">

                <!-- LEFT IMAGE -->
                <div class="col-md-4 text-center">
                    <img src="<?php echo BASE_URL . 'images/power_products/air_circuit_breaker/ASCO S300.jpg'; ?>" style="border-radius: 10px;" alt="BlokSeT">
                    <div><a href="<?php echo BASE_URL . 'contact.php'; ?>" class=" btn btn-light-orange px-4 enquiry-detail-btn">
                            Enquire Now
                        </a></div>
                </div>

                <!-- RIGHT CONTENT -->
                <div class="col-md-8">

                    <h2 class="fw-bold border-bottom pb-2">
                        ASCO S300
                    </h2>

                    <div class="row mt-3">

                        <!-- LEFT TEXT CONTENT -->
                        <div class="col-md-7">

                            <ul class="ps-3">
                                <li style="display: flex;">
                                    <div><i class="fas fa-check-circle"></i></div>
                                    <div>&nbsp;Auto transfer up to 3000A ensures critical load reliability</div>
                                </li>
                                <li><i class="fas fa-check-circle"></i> Single-solenoid mechanism enables fast 24-50 ms transfer</li>
                                <li style="display: flex;">
                                    <div><i class="fas fa-check-circle"></i></div>
                                    <div>&nbsp;Advanced sensing with in-phase monitoring and overlapping neutral design</div>
                                </li>
                                <li style="display: flex;">
                                    <div><i class="fas fa-check-circle"></i></div>
                                    <div>&nbsp;Group G Controller supports AMF and engine exerciser functions with rugged, true double-throw build</div>
                                </li>
                            </ul>

                            <h5 class=" mt-4">Application</h5>

                            <div class="row mt-3">

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> Data Centre</div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div> <i class="fas fa-check-circle"></i> Healthcare </div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> Infrastructure</div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> Commercial Buildings</div>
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
                                    <strong>Reliable:</strong><br>
                                    Safe,certified design for <br>
                                    essential loads
                                </div>
                            </div>

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong>User-friendly operation</strong>
                                </div>
                            </div>

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong>Performance:</strong><br>
                                    High capacity assurance
                                </div>
                            </div>

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong>Certification:</strong><br>
                                    IEC 60947-6-1
                                </div>
                            </div>

                        </div>

                    </div>

                </div>

            </div>

            <div class="row product-box ">

                <!-- LEFT IMAGE -->
                <div class="col-md-4 text-center">
                    <img src="<?php echo BASE_URL . 'images/power_products/air_circuit_breaker/transferpact.jpg'; ?> " style="border-radius: 10px;" alt=" BlokSeT">
                    <div><a href="<?php echo BASE_URL . 'contact.php'; ?>" class=" btn btn-light-orange px-4 enquiry-detail-btn">
                            Enquire Now
                        </a></div>
                </div>

                <!-- RIGHT CONTENT -->
                <div class="col-md-8">

                    <h2 class="fw-bold border-bottom pb-2">
                        TransferPacT
                    </h2>

                    <div class="row mt-3">

                        <!-- LEFT TEXT CONTENT -->
                        <div class="col-md-7">

                            <ul class="ps-3">
                                <li style="display: flex;">
                                    <div><i class="fas fa-check-circle"></i></div>
                                    <div>&nbsp;Ultra-fast transfer, solenoid operated switch</div>
                                </li>
                                <li style="display: flex;">
                                    <div><i class="fas fa-check-circle"></i></div>
                                    <div>&nbsp;Modular, upgradeable, natively connected design</div>
                                </li>

                                <li style="display: flex;">
                                    <div><i class="fas fa-check-circle"></i> </div>
                                    <div>&nbsp;Short circuit coordination, plug-and-play modules</div>
                                </li>
                                <li><i class="fas fa-check-circle"></i> LCD display, built-in controller, compact; Cybersecure
                                </li>
                            </ul>

                            <h5 class=" mt-4">Application</h5>

                            <div class="row mt-3">

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> CIB</div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div> <i class="fas fa-check-circle"></i> High-end Residential </div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> High-Rise Buildings</div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> Discrete Industry</div>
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
                                    <strong>Certified:</strong><br>
                                    Built to global standards <br>
                                    with robust design
                                </div>
                            </div>

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong>Smart:</strong><br>
                                    Natively connected transfer <br>
                                    switch with digital monitoring
                                </div>
                            </div>

                            <div class="feature-item mb-3" style="display:flex;">
                                <div class=" icon-circle">
                                    <i class="fa-solid fa-check"></i>
                                </div>
                                <div>
                                    <strong>Reliable:</strong><br>
                                    High capacity and easy operation
                                </div>
                            </div>

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong>Certification:</strong><br>
                                    SL 1 IEC62443 compliant,<br>
                                    IEC 60947-6-1
                                </div>
                            </div>

                        </div>

                    </div>

                </div>

            </div>

            <div class="row product-box ">

                <!-- LEFT IMAGE -->
                <div class="col-md-4 text-center">
                    <img src="<?php echo BASE_URL . 'images/power_products/air_circuit_breaker/wotpc.jpg'; ?> " style="border-radius: 10px;" alt=" BlokSeT">
                    <div><a href="<?php echo BASE_URL . 'contact.php'; ?>" class=" btn btn-light-orange px-4 enquiry-detail-btn">
                            Enquire Now
                        </a></div>
                </div>

                <!-- RIGHT CONTENT -->
                <div class="col-md-8">

                    <h2 class="fw-bold border-bottom pb-2">
                        WOTPC
                    </h2>

                    <div class="row mt-3">

                        <!-- LEFT TEXT CONTENT -->
                        <div class="col-md-7">

                            <ul class="ps-3">
                                <li style="display: flex;">
                                    <div><i class="fas fa-check-circle"></i></div>
                                    <div>&nbsp;High-performance PC-class transfer switch</div>
                                </li>
                                <li style="display: flex;">
                                    <div><i class="fas fa-check-circle"></i></div>
                                    <div>&nbsp;Durable solenoid coil, long cycle life; < 0.5s transfer, padlock centre-off design </div>
                                </li>

                                <li style="display: flex;">
                                    <div><i class="fas fa-check-circle"></i> </div>
                                    <div>&nbsp;Withstands 65kA/3s, 90kA/1 s faults.</div>
                                </li>
                                <li><i class="fas fa-check-circle"></i> Advanced sensing, logging, and protection
                                </li>
                            </ul>

                            <h5 class=" mt-4">Application</h5>

                            <div class="row mt-3">

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> CIB</div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div> <i class="fas fa-check-circle"></i> High-end Residential </div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> High-Rise Buildings</div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> Discrete Industry</div>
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
                                    <strong>Durable</strong><br>
                                    long life cycle
                                </div>
                            </div>

                            <div class="feature-item mb-3" style="display:flex;">
                                <div class=" icon-circle">
                                    <i class="fa-solid fa-check"></i>
                                </div>
                                <div>
                                    <strong>Safe</strong><br>
                                </div>
                            </div>

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong>Connected</strong><br>
                                    Digital connectivity for smart <br>
                                    monitoring and control
                                </div>
                            </div>

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong>Certification:</strong><br>
                                    IEC 60947-6-1
                                </div>
                            </div>

                        </div>

                    </div>

                </div>

            </div>

            <div class="row product-box ">

                <!-- LEFT IMAGE -->
                <div class="col-md-4 text-center">
                    <img src="<?php echo BASE_URL . 'images/power_products/air_circuit_breaker/watsn_ats_and_rts.jpg'; ?>" style="border-radius: 10px;" alt="BlokSeT">
                    <div><a href="<?php echo BASE_URL . 'contact.php'; ?>" class=" btn btn-light-orange px-4 enquiry-detail-btn">
                            Enquire Now
                        </a></div>
                </div>

                <!-- RIGHT CONTENT -->
                <div class="col-md-8">

                    <h2 class="fw-bold border-bottom pb-2">
                        WATSN - ATS & RTS
                    </h2>

                    <div class="row mt-3">

                        <!-- LEFT TEXT CONTENT -->
                        <div class="col-md-7">

                            <ul class="ps-3">
                                <li style="display: flex;">
                                    <div><i class="fas fa-check-circle"></i></div>
                                    <div>&nbsp;Reliable transfer switch with fault protection; < 1 00ms transfer,padlock centre-off design</div>
                                </li>
                                <li style="display: flex;">
                                    <div><i class="fas fa-check-circle"></i></div>
                                    <div>&nbsp;Supports ATSE/RTSE, modular add-ons; Safe under overload and short circuit</div>
                                </li>
                            </ul>

                            <h5 class=" mt-4">Application</h5>

                            <div class="row mt-3">

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> CIB</div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div> <i class="fas fa-check-circle"></i> High-end Residential </div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> High-Rise Buildings</div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> Discrete Industry</div>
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
                                    <strong>Safe</strong><br>
                                    AC33B rated , Class B protection
                                </div>
                            </div>

                            <div class="feature-item mb-3" style="display:flex;">
                                <div class=" icon-circle">
                                    <i class="fa-solid fa-check"></i>
                                </div>
                                <div>
                                    <strong>Durable</strong><br>
                                    Built for long-lasting,reliable <br> performance
                                </div>
                            </div>
                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong>Flexible</strong><br>
                                    Adaptable design to meet diverse <br>
                                    application needs
                                </div>
                            </div>

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong>Certification:</strong><br>
                                    IEC 60947-6-1
                                </div>
                            </div>

                        </div>

                    </div>

                </div>

            </div>

            <div class="row product-box ">

                <!-- LEFT IMAGE -->
                <div class="col-md-4 text-center">
                    <img src="<?php echo BASE_URL . 'images/power_products/air_circuit_breaker/compact_ins.jpg'; ?> " style="border-radius: 10px;" alt=" BlokSeT">
                    <div><a href="<?php echo BASE_URL . 'contact.php'; ?>" class=" btn btn-light-orange px-4 enquiry-detail-btn">
                            Enquire Now
                        </a></div>
                </div>

                <!-- RIGHT CONTENT -->
                <div class="col-md-8">

                    <h2 class="fw-bold border-bottom pb-2">
                        Compact INS
                    </h2>

                    <div class="row mt-3">

                        <!-- LEFT TEXT CONTENT -->
                        <div class="col-md-7">

                            <ul class="ps-3">
                                <li style="display: flex;">
                                    <div><i class="fas fa-check-circle"></i></div>
                                    <div>&nbsp;Reliable disconnection for safe circuit isolation.</div>
                                </li>
                                <li style="display: flex;">
                                    <div><i class="fas fa-check-circle"></i></div>
                                    <div>&nbsp;Robust performance up to 60°C with overload and short-circuit protection</div>
                                </li>

                                <li style="display: flex;">
                                    <div><i class="fas fa-check-circle"></i> </div>
                                    <div>&nbsp;Wide accessory range with enclosures for harsh environments.</div>
                                </li>
                                <li style="display: flex;">
                                    <div><i class="fas fa-check-circle"></i> </div>
                                    <div>&nbsp;Enhanced connectivity via PowerTag sensors and EcoStruxure Power</div>
                                </li>
                            </ul>

                            <h5 class=" mt-4">Application</h5>

                            <div class="row mt-3">

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> Discrete Industry</div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div> <i class="fas fa-check-circle"></i> Residential </div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> Small CIB</div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> Retail</div>
                                </div>

                            </div>

                        </div>

                        <!-- RIGHT FEATURE ICONS -->
                        <div class="col-md-5">

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong>Safe:</strong><br>
                                    Certified design ensuring <br>
                                    reliable protection
                                </div>
                            </div>

                            <div class="feature-item mb-3" style="display:flex;">
                                <div class=" icon-circle">
                                    <i class="fa-solid fa-check"></i>
                                </div>
                                <div>
                                    <strong>Efficient: </strong><br>
                                    Simple, user-friendly operation
                                </div>
                            </div>

                            <div class="feature-item mb-3" style="display:flex;">
                                <div class=" icon-circle">
                                    <i class="fa-solid fa-check"></i>
                                </div>
                                <div>
                                    <strong>Versatile:</strong><br>
                                    Ideal for manual source <br>
                                    changeover applications
                                </div>
                            </div>


                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong>Certification:</strong><br>
                                    IEc 60947-1, IEC 60947-3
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