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

    <title>ARC Protection</title>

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
                        <h1>ARC Protection</h1>
                        <!-- <span class="line"></span> -->
                        <!-- <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiu tempor incididunt ut
                            labore et dolore magna aliqua.</p> -->
                    </div>
                    <div class="page-breadcrumb-inner">
                        <div class="page-breadcrumb">
                            <div class="breadcrumb-list">
                                <ul>
                                    <li><a href="<?php echo BASE_URL . 'index.php'; ?>">Home</a></li>
                                    <li><a href="<?php echo BASE_URL . 'digital-energy.php'; ?>">Digital Energy</a></li>
                                    <li> ARC Protection </li>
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
                    <img src="<?php echo BASE_URL . 'images/digital_energy/arc_protection/powerlogic_a1_and_a3.jpg'; ?>" style="border-radius: 10px;" alt="Powerlogic_A1_A3">
                    <div><a href="<?php echo BASE_URL . 'contact.php'; ?>" class=" btn btn-light-orange px-4 enquiry-detail-btn">
                            Enquire Now
                        </a></div>
                </div>

                <!-- RIGHT CONTENT -->
                <div class="col-md-8">

                    <h2 class="fw-bold border-bottom pb-2">
                        Powerlogic A1 & A3
                    </h2>

                    <div class="row mt-3">

                        <!-- LEFT TEXT CONTENT -->
                        <div class="col-md-7">

                            <ul class="ps-3">
                                <li><i class="fas fa-check-circle"></i> Easy wiring and cabling</li>
                                <li><i class="fas fa-check-circle"></i> Permanent auto-diagnosis for device and system</li>
                                <li style="display: flex;">
                                    <div><i class="fas fa-check-circle"></i></div>
                                    <div>&nbsp;High performances and multiple sensors and trip outputs</div>
                                </li>
                                <li><i class="fas fa-check-circle"></i> Scalability and easy evolution of system</li>
                            </ul>

                            <h5 class=" mt-4">Application</h5>

                            <div class="row mt-3">

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> Utilities </div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> Green Power Generation </div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> Power Generation </div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> CPG </div>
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
                                    <strong> Reliable</strong><br>
                                </div>
                            </div>

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong> Durable</strong><br>
                                </div>
                            </div>

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong> Compact</strong><br>
                                </div>
                            </div>

                        </div>

                    </div>

                </div>

            </div>

            <div class="row product-box ">

                <!-- LEFT IMAGE -->
                <div class="col-md-4 text-center">
                    <img src="<?php echo BASE_URL . 'images/digital_energy/arc_protection/powerlogic_a5.jpg'; ?>" style="border-radius: 10px;" alt="Powerlogic_A5">
                    <div><a href="<?php echo BASE_URL . 'contact.php'; ?>" class=" btn btn-light-orange px-4 enquiry-detail-btn">
                            Enquire Now
                        </a></div>
                </div>

                <!-- RIGHT CONTENT -->
                <div class="col-md-8">

                    <h2 class="fw-bold border-bottom pb-2">
                        Powerlogic A5
                    </h2>

                    <div class="row mt-3">

                        <!-- LEFT TEXT CONTENT -->
                        <div class="col-md-7">

                            <ul class="ps-3">
                                <li><i class="fas fa-check-circle"></i> Engineered for the most demanding environments</li>
                                <li><i class="fas fa-check-circle"></i> Event logs and disturbance recording</li>
                                <li><i class="fas fa-check-circle"></i> Continuous supervision of sensors</li>
                                <li style="display: flex;">
                                    <div><i class="fas fa-check-circle"></i></div>
                                    <div>&nbsp;Connection of portable arc sensor, except VAM 4C and VAM 4CD</div>
                                </li>
                            </ul>

                            <h5 class=" mt-4">Application</h5>

                            <div class="row mt-3">

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> Utilities </div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div style="display: flex;">
                                        <div><i class="fas fa-check-circle"></i></div>
                                        <div> Green Power Generation </div>
                                    </div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> Power Generation </div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> Power distribution </div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> CPG </div>
                                </div>

                            </div>

                        </div>

                        <!-- RIGHT FEATURE ICONS -->
                        <div class="col-md-5">

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong> Scalable Solution</strong><br>
                                </div>
                            </div>

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong> Large systems</strong><br>
                                </div>
                            </div>

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong> Reliable</strong><br>
                                </div>
                            </div>

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong> Compliance: </strong><br>
                                    IEC 60870-5-101 and <br> IEC 60870-5-501
                                </div>
                            </div>

                        </div>

                    </div>

                </div>

            </div>

            <div class="row product-box ">

                <!-- LEFT IMAGE -->
                <div class="col-md-4 text-center">
                    <img src="<?php echo BASE_URL . 'images/digital_energy/arc_protection/powerlogic_t300.jpg'; ?>" style="border-radius: 10px;" alt="Powerlogic_T300">
                    <div><a href="<?php echo BASE_URL . 'contact.php'; ?>" class=" btn btn-light-orange px-4 enquiry-detail-btn">
                            Enquire Now
                        </a></div>
                </div>

                <!-- RIGHT CONTENT -->
                <div class="col-md-8">

                    <h2 class="fw-bold border-bottom pb-2">
                        Powerlogic T300
                    </h2>

                    <div class="row mt-3">

                        <!-- LEFT TEXT CONTENT -->
                        <div class="col-md-7">

                            <ul class="ps-3">
                                <li><i class="fas fa-check-circle"></i> Peer to peer and redundant communication</li>
                                <li style="display: flex;">
                                    <div><i class="fas fa-check-circle"></i></div>
                                    <div>&nbsp;Secure authentication: RBAC, protocol, Radius/LDAP central server</div>
                                </li>
                                <li><i class="fas fa-check-circle"></i> Open IEC 61131-3 PLC for Network Automation</li>
                                <li><i class="fas fa-check-circle"></i> Open to 3rd party devices</li>
                                <li><i class="fas fa-check-circle"></i> Simplified maintenance</li>
                            </ul>

                            <h5 class=" mt-4">Application</h5>

                            <div class="row mt-3">

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> MV/MV+LV substations </div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> Healthcare </div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> Electrical utilities </div>
                                </div>

                            </div>

                        </div>

                        <!-- RIGHT FEATURE ICONS -->
                        <div class="col-md-5">

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong> Sustainability:</strong><br>
                                    Reduced wastage
                                </div>
                            </div>

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong> Reliability: </strong><br>
                                    Increased resilience of systems
                                </div>
                            </div>

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong> Versatile Applications</strong><br>
                                </div>
                            </div>

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong> Compliance:</strong><br>
                                    IEC 62443-4-1, -2, IEC 62351, <br> IEEE P1186
                                </div>
                            </div>

                        </div>

                    </div>

                </div>

            </div>

            <div class="row product-box ">

                <!-- LEFT IMAGE -->
                <div class="col-md-4 text-center">
                    <img src="<?php echo BASE_URL . 'images/digital_energy/arc_protection/powerlogic_t500.jpg'; ?>" style="border-radius: 10px;" alt="Powerlogic_sT500">
                    <div><a href="<?php echo BASE_URL . 'contact.php'; ?>" class=" btn btn-light-orange px-4 enquiry-detail-btn">
                            Enquire Now
                        </a></div>
                </div>

                <!-- RIGHT CONTENT -->
                <div class="col-md-8">

                    <h2 class="fw-bold border-bottom pb-2">
                        Powerlogic T500
                    </h2>

                    <div class="row mt-3">

                        <!-- LEFT TEXT CONTENT -->
                        <div class="col-md-7">

                            <ul class="ps-3">
                                <li style="display: flex;">
                                    <div><i class="fas fa-check-circle"></i></div>
                                    <div>&nbsp;Fully redundant hot-swappable modular hardware - Backwards compatible with Saitel DP</div>
                                </li>
                                <li><i class="fas fa-check-circle"></i> Maximise operational lifecycle efficiency</li>
                                <li><i class="fas fa-check-circle"></i> Lightweight web based substation HMI</li>
                                <li style="display: flex;">
                                    <div><i class="fas fa-check-circle"></i></div>
                                    <div>&nbsp;IED protocols: Modbus, DNP3, IEC 60870-101/103/104, OPC-UA (including TLS)</div>
                                </li>
                            </ul>

                            <h5 class=" mt-4">Application</h5>

                            <div class="row mt-3">

                                <div class="col-6 mb-3">
                                    <div><i class="fas fa-check-circle"></i> Utility </div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div style="display: flex;">
                                        <div><i class="fas fa-check-circle"></i></div>
                                        <div>&nbsp;Ind - OG, MMM, Rai-Electro Intensive </div>
                                    </div>
                                </div>

                                <div class="col-6 mb-3">
                                    <div style="display: flex;">
                                        <div><i class="fas fa-check-circle"></i></div>
                                        <div>&nbsp;Critical Buildings: Data centers & Hospitals </div>
                                    </div>
                                </div>

                            </div>

                        </div>

                        <!-- RIGHT FEATURE ICONS -->
                        <div class="col-md-5">

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong> Cybersecure</strong><br>
                                </div>
                            </div>

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong> Redundant:</strong><br>
                                    Hot swappable hardware
                                </div>
                            </div>

                            <div class="feature-item mb-3">
                                <div class="icon-circle"><i class="fa-solid fa-check"></i></div>
                                <div>
                                    <strong> scalable:</strong><br>
                                    Upto 100k datapoints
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