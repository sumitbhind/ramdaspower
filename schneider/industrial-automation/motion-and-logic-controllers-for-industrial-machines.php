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

    <title>Motion & Logic Controllers For Industrial Machines</title>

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
                        <h1>Motion & Logic Controllers For Industrial Machines</h1>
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
                                    <li> Motion & Logic Controllers For Industrial Machines</li>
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
                    <img src="<?php echo BASE_URL . 'images\industrial_automation\motion_and_logic_controllers_for_industrial_machines\pacdrive_3.jpg'; ?>" style="border-radius: 10px;" alt="PacDrive_3">
                    <div><a href="<?php echo BASE_URL . 'contact.php'; ?>" class=" btn btn-light-orange px-4 enquiry-detail-btn">
                            Enquire Now
                        </a></div>
                </div>

                <!-- RIGHT CONTENT -->
                <div class="col-md-8">

                    <h2 class="fw-bold border-bottom pb-2">
                        PacDrive 3
                    </h2>

                    <div class="row mt-3">

                        <!-- LEFT TEXT CONTENT -->
                        <div class="col-md-7">

                            <ul class="ps-3">
                                <li style="display: flex;">
                                    <div><i class="fas fa-check-circle"></i></div>
                                    <div>&nbsp;High end Motion controllers supporting up to 130 servo/robot axes and 255 virtual axes with a 1 ms update rate.</div>
                                </li>
                                <li><i class="fas fa-check-circle"></i> Supports Sercos III, TCP/IP, and other fieldbuses.</li>
                            </ul>

                            <h5 class=" mt-4">Application</h5>

                            <div class="row mt-3">

                                <div class="col-6 mb-3">
                                    <div> <i class="fas fa-check-circle"></i> Packaging</div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> Pharma</div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> Food and beverage </div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div style="display: flex;">
                                        <div><i class="fas fa-check-circle"></i></div>
                                        <div>&nbsp;Electronic & electrical equipment</div>
                                    </div>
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
                                    <strong>Scalable Control </strong><br>
                                </div>
                            </div>

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong> Efficient Engineering</strong><br>
                                </div>
                            </div>

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong>Seamless Integration</strong><br>
                                </div>
                            </div>

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong> Safety</strong><br>
                                </div>
                            </div>

                        </div>

                    </div>

                </div>

            </div>

            <div class="row product-box ">

                <!-- LEFT IMAGE -->
                <div class="col-md-4 text-center">
                    <img src="<?php echo BASE_URL . 'images\industrial_automation\motion_and_logic_controllers_for_industrial_machines\modicon_m262.jpg'; ?>" style="border-radius: 10px;" alt="Modicon_M262_IIoT-ready_logic_&_motion_controller">
                    <div><a href="<?php echo BASE_URL . 'contact.php'; ?>" class=" btn btn-light-orange px-4 enquiry-detail-btn">
                            Enquire Now
                        </a></div>
                </div>

                <!-- RIGHT CONTENT -->
                <div class="col-md-8">

                    <h2 class="fw-bold border-bottom pb-2">
                        Modicon M262 IIoT-ready logic & motion controller
                    </h2>

                    <div class="row mt-3">

                        <!-- LEFT TEXT CONTENT -->
                        <div class="col-md-7">

                            <ul class="ps-3">
                                <li style="display: flex;">
                                    <div><i class="fas fa-check-circle"></i></div>
                                    <div>&nbsp;Embedded protocols with TLS encryption and Achilles certification</div>
                                </li>
                                <li style="display: flex;">
                                    <div><i class="fas fa-check-circle"></i></div>
                                    <div>&nbsp;Dual-core CPU delivering 3 ns/inst. logic and 24-axis sync in 4 ms.</div>
                                </li>
                                <li style="display: flex;">
                                    <div><i class="fas fa-check-circle"></i></div>
                                    <div>&nbsp;Supports Modicon TM3/5 I/0 modules, Sercos fieldbus, and smart communication modules</div>
                                </li>
                            </ul>

                            <h5 class=" mt-4">Application</h5>

                            <div class="row mt-3">

                                <div class="col-6 mb-3">
                                    <div> <i class="fas fa-check-circle"></i> Packaging</div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> Material Handling</div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> Material Working </div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div style="display: flex;">
                                        <div><i class="fas fa-check-circle"></i></div>
                                        <div>&nbsp;Food and beverage</div>
                                    </div>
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
                                    <strong> Cloud-Ready </strong><br>
                                </div>
                            </div>

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong> Cyber Secure</strong><br>
                                </div>
                            </div>

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong> High Performance</strong><br>
                                </div>
                            </div>

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong> Scalable</strong><br>
                                </div>
                            </div>

                        </div>

                    </div>

                </div>

            </div>

            <div class="row product-box ">

                <!-- LEFT IMAGE -->
                <div class="col-md-4 text-center">
                    <img src="<?php echo BASE_URL . 'images\industrial_automation\motion_and_logic_controllers_for_industrial_machines\logic_controller_modicon_m251.jpg'; ?>" style="border-radius: 10px;" alt="Logic_Controller - Modicon_M251">
                    <div><a href="<?php echo BASE_URL . 'contact.php'; ?>" class=" btn btn-light-orange px-4 enquiry-detail-btn">
                            Enquire Now
                        </a></div>
                </div>

                <!-- RIGHT CONTENT -->
                <div class="col-md-8">

                    <h2 class="fw-bold border-bottom pb-2">
                        Logic Controller - Modicon M251
                    </h2>

                    <div class="row mt-3">

                        <!-- LEFT TEXT CONTENT -->
                        <div class="col-md-7">

                            <ul class="ps-3">
                                <li><i class="fas fa-check-circle"></i> Reliability with integrated dual ethernet port.</li>
                                <li style="display: flex;">
                                    <div><i class="fas fa-check-circle"></i></div>
                                    <div>&nbsp;Embeded SD card, Web/FTP server, and powerful data exchange features.</div>
                                </li>
                            </ul>

                            <h5 class=" mt-4">Application</h5>

                            <div class="row mt-3">

                                <div class="col-6 mb-3">
                                    <div> <i class="fas fa-check-circle"></i> Pumping</div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> Conveying</div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> Material Handling </div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div style="display: flex;">
                                        <div><i class="fas fa-check-circle"></i></div>
                                        <div>&nbsp;Hoisting</div>
                                    </div>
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
                                    <strong>Distributed Architecture </strong><br>
                                </div>
                            </div>

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong> Seamless Integration</strong><br>
                                </div>
                            </div>

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong> High Performance</strong><br>
                                </div>
                            </div>

                        </div>

                    </div>

                </div>

            </div>

            <div class="row product-box ">

                <!-- LEFT IMAGE -->
                <div class="col-md-4 text-center">
                    <img src="<?php echo BASE_URL . 'images\industrial_automation\motion_and_logic_controllers_for_industrial_machines\logic_controller_modicon_m241.jpg'; ?>" style="border-radius: 10px;" alt="Logic_Controller - Modicon_M241">
                    <div><a href="<?php echo BASE_URL . 'contact.php'; ?>" class=" btn btn-light-orange px-4 enquiry-detail-btn">
                            Enquire Now
                        </a></div>
                </div>

                <!-- RIGHT CONTENT -->
                <div class="col-md-8">

                    <h2 class="fw-bold border-bottom pb-2">
                        Logic Controller - Modicon M241
                    </h2>

                    <div class="row mt-3">

                        <!-- LEFT TEXT CONTENT -->
                        <div class="col-md-7">

                            <ul class="ps-3">
                                <li style="display: flex;">
                                    <div><i class="fas fa-check-circle"></i></div>
                                    <div>&nbsp;Offers up to 5 embedded communication ports, pulse train outputs, and high-speed counters</div>
                                </li>
                                <li style="display: flex;">
                                    <div><i class="fas fa-check-circle"></i></div>
                                    <div>&nbsp;Easily expandable with I/0 modules, motor starters, and application cartridges.</div>
                                </li>
                                <li><i class="fas fa-check-circle"></i> Supports web/FTP servers,wireless access,and SD card</li>
                            </ul>

                            <h5 class=" mt-4">Application</h5>

                            <div class="row mt-3">

                                <div class="col-6 mb-3">
                                    <div> <i class="fas fa-check-circle"></i> Packaging</div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> Pumping</div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> Conveying</div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div style="display: flex;">
                                        <div><i class="fas fa-check-circle"></i></div>
                                        <div>&nbsp;Material Handling</div>
                                    </div>
                                </div>

                            </div>

                        </div>

                        <!-- RIGHT FEATURE ICONS -->
                        <div class="col-md-5">

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong> High Performance</strong><br>
                                </div>
                            </div>

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong>Seamless Integration</strong><br>
                                </div>
                            </div>

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong> Scalable</strong><br>
                                </div>
                            </div>

                        </div>

                    </div>

                </div>

            </div>

            <div class="row product-box ">

                <!-- LEFT IMAGE -->
                <div class="col-md-4 text-center">
                    <img src="<?php echo BASE_URL . 'images\industrial_automation\motion_and_logic_controllers_for_industrial_machines\logic_controller_modicon_m221.jpg'; ?>" style="border-radius: 10px;" alt="Logic_Controller - Modicon_M221">
                    <div><a href="<?php echo BASE_URL . 'contact.php'; ?>" class=" btn btn-light-orange px-4 enquiry-detail-btn">
                            Enquire Now
                        </a></div>
                </div>

                <!-- RIGHT CONTENT -->
                <div class="col-md-8">

                    <h2 class="fw-bold border-bottom pb-2">
                        Logic Controller - Modicon M221
                    </h2>

                    <div class="row mt-3">

                        <!-- LEFT TEXT CONTENT -->
                        <div class="col-md-7">

                            <ul class="ps-3">
                                <li style="display: flex;">
                                    <div><i class="fas fa-check-circle"></i></div>
                                    <div>&nbsp;Offers embedded SD card, USB, Ethernet, serial ports, and analog input extension</div>
                                </li>
                                <li style="display: flex;">
                                    <div><i class="fas fa-check-circle"></i></div>
                                    <div>&nbsp;Supports TM3 modules, Lexium drives, and safety integration.</div>
                                </li>
                                <li style="display: flex;">
                                    <div><i class="fas fa-check-circle"></i></div>
                                    <div>&nbsp;Easily programmed via free EcoStruxure Machine Expert - Basic software</div>
                                </li>
                            </ul>

                            <h5 class=" mt-4">Application</h5>

                            <div class="row mt-3">

                                <div class="col-6 mb-3">
                                    <div> <i class="fas fa-check-circle"></i> Packaging</div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> Pumping</div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> Conveying </div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div style="display: flex;">
                                        <div><i class="fas fa-check-circle"></i></div>
                                        <div>&nbsp;Material Handling</div>
                                    </div>
                                </div>

                            </div>

                        </div>

                        <!-- RIGHT FEATURE ICONS -->
                        <div class="col-md-5">

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong> Easy to use </strong><br>
                                </div>
                            </div>

                            <div class="feature-item mb-3" style="display:flex;">
                                <div class=" icon-circle">
                                    <i class="fa-solid fa-check"></i>
                                </div>
                                <div>
                                    <strong>Scalable Control </strong><br>
                                </div>
                            </div>
                        </div>

                    </div>

                </div>

            </div>

            <div class="row product-box ">

                <!-- LEFT IMAGE -->
                <div class="col-md-4 text-center">
                    <img src="<?php echo BASE_URL . 'images\industrial_automation\motion_and_logic_controllers_for_industrial_machines\logic_controller_modicon_m200.jpg'; ?>" style="border-radius: 10px;" alt="Logic_Controller - Modicon_Easy_M200">
                    <div><a href="<?php echo BASE_URL . 'contact.php'; ?>" class=" btn btn-light-orange px-4 enquiry-detail-btn">
                            Enquire Now
                        </a></div>
                </div>

                <!-- RIGHT CONTENT -->
                <div class="col-md-8">

                    <h2 class="fw-bold border-bottom pb-2">
                        Logic Controller - Modicon Easy M200
                    </h2>

                    <div class="row mt-3">

                        <!-- LEFT TEXT CONTENT -->
                        <div class="col-md-7">

                            <ul class="ps-3">
                                <li style="display: flex;">
                                    <div><i class="fas fa-check-circle"></i></div>
                                    <div>&nbsp;Supports up to 196 I/Os and 2-axis motion with expansion modules</div>
                                </li>
                                <li><i class="fas fa-check-circle"></i> Includes Ethernet, USB, SD card for easy maintenance</li>
                            </ul>

                            <h5 class=" mt-4">Application</h5>

                            <div class="row mt-3">

                                <div class="col-6 mb-3">
                                    <div> <i class="fas fa-check-circle"></i> Packaging</div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> Pumping</div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> Conveying </div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div style="display: flex;">
                                        <div><i class="fas fa-check-circle"></i></div>
                                        <div>&nbsp;Material Handling</div>
                                    </div>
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
                                    <strong> Easy to use </strong><br>
                                </div>
                            </div>

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong> Cost-Effective</strong><br>
                                </div>
                            </div>

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong>Reliable </strong><br>
                                </div>
                            </div>

                        </div>

                    </div>

                </div>

            </div>

            <div class="row product-box ">

                <!-- LEFT IMAGE -->
                <div class="col-md-4 text-center">
                    <img src="<?php echo BASE_URL . 'images\industrial_automation\motion_and_logic_controllers_for_industrial_machines\logic_controller_modicon_m100.jpg'; ?>" style="border-radius: 10px;" alt="Logic_Controller- Modicon_Easy_M100">
                    <div><a href="<?php echo BASE_URL . 'contact.php'; ?>" class=" btn btn-light-orange px-4 enquiry-detail-btn">
                            Enquire Now
                        </a></div>
                </div>

                <!-- RIGHT CONTENT -->
                <div class="col-md-8">

                    <h2 class="fw-bold border-bottom pb-2">
                        Logic Controller- Modicon Easy M100
                    </h2>

                    <div class="row mt-3">

                        <!-- LEFT TEXT CONTENT -->
                        <div class="col-md-7">

                            <ul class="ps-3">
                                <li style="display: flex;">
                                    <div><i class="fas fa-check-circle"></i></div>
                                    <div>&nbsp;Offers essential I/Os, AC power, relay outputs, and serial communication.</div>
                                </li>
                                <li><i class="fas fa-check-circle"></i> Powerless download for fast setup with USB port.</li>
                                <li><i class="fas fa-check-circle"></i> Easy updates and duplication with micro SD card.</li>
                            </ul>

                            <h5 class=" mt-4">Application</h5>

                            <div class="row mt-3">

                                <div class="col-6 mb-3">
                                    <div> <i class="fas fa-check-circle"></i> Packaging</div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> Pumping</div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> Conveying </div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div style="display: flex;">
                                        <div><i class="fas fa-check-circle"></i></div>
                                        <div>&nbsp;Material Handling</div>
                                    </div>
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
                                    <strong> Easy to use </strong><br>
                                </div>
                            </div>

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong> Cost-effective</strong><br>
                                </div>
                            </div>

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong>Reliable</strong><br>
                                </div>
                            </div>

                        </div>

                    </div>

                </div>

            </div>

            <div class="row product-box ">

                <!-- LEFT IMAGE -->
                <div class="col-md-4 text-center">
                    <img src="<?php echo BASE_URL . 'images\industrial_automation\motion_and_logic_controllers_for_industrial_machines\smart_relay_zelio_logic_sr2sr3.jpg'; ?>" style="border-radius: 10px;" alt="Smart_Relay - Zelio_Logic_SR2/SR3">
                    <div><a href="<?php echo BASE_URL . 'contact.php'; ?>" class=" btn btn-light-orange px-4 enquiry-detail-btn">
                            Enquire Now
                        </a></div>
                </div>

                <!-- RIGHT CONTENT -->
                <div class="col-md-8">

                    <h2 class="fw-bold border-bottom pb-2">
                        Smart Relay - Zelio Logic SR2/SR3
                    </h2>

                    <div class="row mt-3">

                        <!-- LEFT TEXT CONTENT -->
                        <div class="col-md-7">

                            <ul class="ps-3">
                                <li style="display: flex;">
                                    <div><i class="fas fa-check-circle"></i></div>
                                    <div>&nbsp; Available in compact and modular versions with up to 40 I/Os.</div>
                                </li>
                                <li style="display: flex;">
                                    <div><i class="fas fa-check-circle"></i></div>
                                    <div>&nbsp;Simple ladder logic programming and intuitive interface make it ideal for non-specialists.</div>
                                </li>
                                <li style="display: flex;">
                                    <div><i class="fas fa-check-circle"></i></div>
                                    <div>&nbsp;Offers a space-saving, affordable alternative to traditional logic systems.</div>
                                </li>
                            </ul>

                            <h5 class=" mt-4">Application</h5>

                            <div class="row mt-3">

                                <div class="col-6 mb-3">
                                    <div> <i class="fas fa-check-circle"></i> Pumping</div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> Conveying</div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> Material Handling</div>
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
                                    <strong>Flexible </strong><br>
                                </div>
                            </div>

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong> Easy to use</strong><br>
                                </div>
                            </div>

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong>Cost-Effective </strong><br>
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